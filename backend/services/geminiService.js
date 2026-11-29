require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

const apiKey = process.env.GEMINI_API_KEY;
const modelName = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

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
    // Attempt basic JSON repairs (unclosed brackets, trailing commas)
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
 * Robust JSON generation with Gemini, retrying on failure
 */
async function generateJSONWithRetry(prompt, maxRetries = 2) {
  if (!genAI) return null;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const model = genAI.getGenerativeModel({
        model: modelName,
        generationConfig: { responseMimeType: 'application/json' }
      });
      const result = await model.generateContent(prompt);
      const responseText = result.response.text();
      const parsed = cleanAndRepairJSON(responseText);
      if (parsed) return parsed;
    } catch (err) {
      console.warn(`Gemini generation attempt ${attempt + 1} failed:`, err.message);
    }
  }
  return null;
}

/**
 * Text generation for Mentor Assistant
 */
async function generateText(prompt) {
  if (!genAI) return null;
  try {
    const model = genAI.getGenerativeModel({ model: modelName });
    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (err) {
    console.warn('Gemini chat generation failed:', err.message);
    return null;
  }
}

module.exports = {
  isGeminiConfigured: !!(genAI && apiKey && apiKey !== 'your_key_here'),
  modelName,
  generateJSONWithRetry,
  generateText,
  cleanAndRepairJSON
};
