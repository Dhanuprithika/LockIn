require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

const apiKey = process.env.GEMINI_API_KEY;
let activeModelName = process.env.GEMINI_MODEL || 'gemini-3-flash-preview';
const FALLBACK_MODEL = 'gemini-3.1-flash-lite';
const TIMEOUT_MS = 20000;

let genAI = null;
if (apiKey && apiKey !== 'your_key_here') {
  try {
    genAI = new GoogleGenerativeAI(apiKey);
  } catch (err) {
    console.warn('Failed to initialize GoogleGenerativeAI:', err.message);
  }
}

/**
 * Strips markdown code blocks and repairs truncated/malformed JSON
 */
function cleanAndRepairJSON(text) {
  if (!text) return null;
  let clean = text.trim();
  if (clean.startsWith('```json')) {
    clean = clean.replace(/^```json/, '').replace(/```$/, '').trim();
  } else if (clean.startsWith('```')) {
    clean = clean.replace(/^```/, '').replace(/```$/, '').trim();
  }

  try {
    return JSON.parse(clean);
  } catch (e1) {
    try {
      let repaired = clean.replace(/,\s*([}\]])/g, '$1');
      const openBrackets = (repaired.match(/\[/g) || []).length;
      const closeBrackets = (repaired.match(/\]/g) || []).length;
      const openBraces = (repaired.match(/\{/g) || []).length;
      const closeBraces = (repaired.match(/\}/g) || []).length;

      for (let i = 0; i < openBraces - closeBraces; i++) repaired += '}';
      for (let i = 0; i < openBrackets - closeBrackets; i++) repaired += ']';

      return JSON.parse(repaired);
    } catch (e2) {
      return null;
    }
  }
}

/**
 * Wraps a promise with a timeout
 */
function withTimeout(promise, ms, description = 'Operation') {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error(`${description} timed out after ${ms / 1000}s`));
    }, ms);
    promise
      .then(res => {
        clearTimeout(timer);
        resolve(res);
      })
      .catch(err => {
        clearTimeout(timer);
        reject(err);
      });
  });
}

/**
 * Checks if an error indicates model not found or unavailable
 */
function isModelNotFoundError(err) {
  const msg = (err && (err.message || String(err))) || '';
  return msg.includes('404') ||
         msg.includes('not found') ||
         msg.includes('no longer available') ||
         msg.includes('is not supported for generateContent');
}

/**
 * Helper to execute Gemini generation with 404 auto-fallback and 20s timeout
 */
async function callGeminiWithResilience(generateFn, description) {
  try {
    return await withTimeout(generateFn(activeModelName), TIMEOUT_MS, description);
  } catch (err) {
    if (isModelNotFoundError(err) && activeModelName !== FALLBACK_MODEL) {
      console.log(`[AI] model switched to ${FALLBACK_MODEL}`);
      activeModelName = FALLBACK_MODEL;
      return await withTimeout(generateFn(activeModelName), TIMEOUT_MS, `${description} (fallback model)`);
    }
    throw err;
  }
}

/**
 * Robust JSON generation with Gemini, retrying on failure
 */
async function generateJSONWithRetry(prompt, maxRetries = 2) {
  if (!genAI) {
    return { data: null, error: apiKey ? 'GoogleGenerativeAI client not initialized' : 'GEMINI_API_KEY is not set' };
  }

  let lastError = 'Unknown Gemini error';
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const result = await callGeminiWithResilience(modelToUse => {
        const model = genAI.getGenerativeModel({
          model: modelToUse,
          generationConfig: { responseMimeType: 'application/json' }
        });
        return model.generateContent(prompt);
      }, 'generateJSON');

      const responseText = result.response.text();
      const parsed = cleanAndRepairJSON(responseText);
      if (parsed) return { data: parsed, error: null };
      lastError = 'Failed to parse JSON response from Gemini';
    } catch (err) {
      lastError = err.message || String(err);
      console.warn(`Gemini generation attempt ${attempt + 1} failed:`, lastError);
    }
  }
  return { data: null, error: lastError };
}

/**
 * Text generation for Mentor Assistant
 */
async function generateText(prompt) {
  if (!genAI) {
    return { data: null, error: apiKey ? 'GoogleGenerativeAI client not initialized' : 'GEMINI_API_KEY is not set' };
  }
  try {
    const result = await callGeminiWithResilience(modelToUse => {
      const model = genAI.getGenerativeModel({ model: modelToUse });
      return model.generateContent(prompt);
    }, 'generateText');

    return { data: result.response.text(), error: null };
  } catch (err) {
    const errMsg = err.message || String(err);
    console.warn('Gemini chat generation failed:', errMsg);
    return { data: null, error: errMsg };
  }
}

module.exports = {
  isGeminiConfigured: !!(genAI && apiKey && apiKey !== 'your_key_here'),
  get modelName() { return activeModelName; },
  generateJSONWithRetry,
  generateText,
  cleanAndRepairJSON
};
