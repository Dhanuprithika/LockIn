import {
  MOCK_RECOMMENDATIONS,
  MOCK_QUESTIONS,
  MOCK_ROADMAP_12WEEKS,
  MOCK_MENTOR_REPLY
} from '../mock/mockData';

export const BASE_URL = 'http://localhost:5000/api';

/**
 * Safe JSON parse helper that strips backticks and handles fallbacks
 */
export function safeParseJSON(text, fallback) {
  if (!text) return fallback;
  try {
    let clean = text.trim();
    if (clean.startsWith('```json')) {
      clean = clean.replace(/^```json/, '').replace(/```$/, '');
    } else if (clean.startsWith('```')) {
      clean = clean.replace(/^```/, '').replace(/```$/, '');
    }
    return JSON.parse(clean);
  } catch (err) {
    console.warn('safeParseJSON failed, using fallback:', err);
    return fallback;
  }
}

const delay = (ms = 900) => new Promise((resolve) => setTimeout(resolve, ms));

export async function recommendCareers(context) {
  try {
    const res = await fetch(`${BASE_URL}/careers/recommend`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(context)
    });
    if (res.ok) {
      const data = await res.json();
      return data;
    }
  } catch (err) {}

  await delay(400);
  return {
    recommendations: MOCK_RECOMMENDATIONS,
    isRealGemini: false,
    offlineMode: true
  };
}

// Fisher-Yates shuffle helper
function shuffleArray(arr) {
  const array = [...arr];
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

export async function generateAssessment(context = {}, count = 10) {
  try {
    const res = await fetch(`${BASE_URL}/assessment/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ context, count })
    });
    if (res.ok) {
      const data = await res.json();
      if (data.questions && data.questions.length >= count) {
        return data;
      }
    }
  } catch (err) {}

  await delay(400);

  // 1. Gather all asked IDs to avoid repeating
  const askedIds = new Set();

  // If userId provided or in localStorage, fetch asked questions from database
  const activeStudentId = context.userId || context.studentId || (typeof localStorage !== 'undefined' ? localStorage.getItem('lockin_user_id') : null);
  if (activeStudentId) {
    try {
      const dbAssessments = await studentApi.getAssessments(activeStudentId);
      if (Array.isArray(dbAssessments)) {
        dbAssessments.forEach((row) => {
          if (Array.isArray(row.askedQuestions)) {
            row.askedQuestions.forEach((q) => {
              if (typeof q === 'string') askedIds.add(q);
              else if (q?.id) askedIds.add(q.id);
            });
          }
        });
      }
    } catch {}
  }
  
  // From context.askedQuestions / context.askedIds directly passed
  const directAsked = context.askedQuestions || context.askedIds;
  if (Array.isArray(directAsked)) {
    directAsked.forEach((item) => {
      if (typeof item === 'string') askedIds.add(item);
      else if (item?.id) askedIds.add(item.id);
    });
  }

  // From context.assessmentHistory
  if (Array.isArray(context.assessmentHistory)) {
    context.assessmentHistory.forEach((item) => {
      if (Array.isArray(item.askedIds)) {
        item.askedIds.forEach((id) => askedIds.add(id));
      }
    });
  } else if (context.assessmentHistory?.askedIds && Array.isArray(context.assessmentHistory.askedIds)) {
    context.assessmentHistory.askedIds.forEach((id) => askedIds.add(id));
  }

  // 2. Determine last assessment score (if any)
  let lastScore = null;
  if (typeof context.lastScore === 'number') {
    lastScore = context.lastScore;
  } else if (Array.isArray(context.assessmentHistory) && context.assessmentHistory.length > 0) {
    const latestInitial = context.assessmentHistory.find((h) => h.type === 'initial');
    if (typeof latestInitial?.overallScore === 'number') {
      lastScore = latestInitial.overallScore;
    }
  }

  // 3. Filter available questions excluding asked questions
  const availableQuestions = MOCK_QUESTIONS.filter((q) => !askedIds.has(q.id));
  const pool = availableQuestions.length >= count ? availableQuestions : MOCK_QUESTIONS;

  // 4. Group by skill
  const bySkill = {
    Python: [],
    Statistics: [],
    SQL: []
  };

  pool.forEach((q) => {
    if (bySkill[q.skill]) {
      bySkill[q.skill].push(q);
    } else {
      bySkill[q.skill] = [q];
    }
  });

  // 5. Adaptive difficulty sorting within each skill bucket
  // If last score was >= 7: sort harder first ('hard' -> 'medium' -> 'fundamentals')
  // If last score was < 5: sort easier fundamentals first ('fundamentals' -> 'medium' -> 'hard')
  // Otherwise: uniform shuffle
  const difficultyWeight = {
    harder: { hard: 3, medium: 2, fundamentals: 1 },
    easier: { fundamentals: 3, medium: 2, hard: 1 }
  };

  const skills = Object.keys(bySkill);
  skills.forEach((skill) => {
    // First shuffle within the bucket to maintain randomness among same-difficulty items
    let bucket = shuffleArray(bySkill[skill]);

    if (lastScore !== null && lastScore >= 7) {
      // Bias slightly harder
      bucket.sort((a, b) => {
        const diffA = difficultyWeight.harder[a.difficulty] || 2;
        const diffB = difficultyWeight.harder[b.difficulty] || 2;
        return (diffB - diffA) + (Math.random() - 0.5) * 0.8;
      });
    } else if (lastScore !== null && lastScore < 5) {
      // Bias easier with more fundamentals
      bucket.sort((a, b) => {
        const diffA = difficultyWeight.easier[a.difficulty] || 2;
        const diffB = difficultyWeight.easier[b.difficulty] || 2;
        return (diffB - diffA) + (Math.random() - 0.5) * 0.8;
      });
    }

    bySkill[skill] = bucket;
  });

  // 6. Pick count questions mixing skills evenly
  const selected = [];
  const basePerSkill = Math.floor(count / skills.length);
  let remainder = count % skills.length;

  skills.forEach((skill) => {
    const targetCount = basePerSkill + (remainder > 0 ? 1 : 0);
    if (remainder > 0) remainder--;
    const picked = bySkill[skill].slice(0, targetCount);
    selected.push(...picked);
  });

  // If any skill fell short, fill from remaining questions in other pools
  if (selected.length < count) {
    const selectedIds = new Set(selected.map((q) => q.id));
    const remaining = shuffleArray(pool.filter((q) => !selectedIds.has(q.id)));
    selected.push(...remaining.slice(0, count - selected.length));
  }

  // 7. Shuffle the final question order
  const shuffledQuestions = shuffleArray(selected);

  // 8. Shuffle options for each question and update correctIndex
  const questionsWithShuffledOptions = shuffledQuestions.map((q) => {
    const originalCorrectOption = q.options[q.correctIndex];
    const shuffledOptions = shuffleArray(q.options);
    const newCorrectIndex = shuffledOptions.indexOf(originalCorrectOption);

    return {
      ...q,
      options: shuffledOptions,
      correctIndex: newCorrectIndex
    };
  });

  return {
    questions: questionsWithShuffledOptions
  };
}

export async function analyseGaps(context, questions, answers) {
  try {
    const res = await fetch(`${BASE_URL}/assessment/analyse`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ context, questions, answers })
    });
    if (res.ok) {
      const data = await res.json();
      return data;
    }
  } catch (err) {}

  await delay(400);
  
  // Calculate real score from answers
  let correctCount = 0;
  const skillBreakdown = {
    Python: { total: 0, correct: 0 },
    Statistics: { total: 0, correct: 0 },
    SQL: { total: 0, correct: 0 }
  };

  questions.forEach((q) => {
    const skill = q.skill || 'Python';
    if (!skillBreakdown[skill]) {
      skillBreakdown[skill] = { total: 0, correct: 0 };
    }
    skillBreakdown[skill].total += 1;
    if (answers[q.id] === q.correctIndex) {
      correctCount += 1;
      skillBreakdown[skill].correct += 1;
    }
  });

  const skillScores = Object.entries(skillBreakdown).map(([skill, stat]) => {
    const score = stat.correct;
    const outOf = stat.total;
    const ratio = outOf > 0 ? score / outOf : 0;
    let status = 'missing';
    if (ratio >= 0.7) status = 'strong';
    else if (ratio >= 0.4) status = 'weak';
    return { skill, score, outOf, status };
  });

  const gaps = {
    strong: skillScores.filter((s) => s.status === 'strong').map((s) => s.skill),
    weak: skillScores.filter((s) => s.status === 'weak').map((s) => s.skill),
    missing: skillScores.filter((s) => s.status === 'missing').map((s) => s.skill)
  };

  return {
    skillScores,
    gaps,
    overallScore: correctCount,
    summary: `You scored ${correctCount}/10. Strong in ${gaps.strong.join(', ') || 'foundations'}, but need targeted reinforcement in ${gaps.weak.concat(gaps.missing).join(', ') || 'advanced modules'}.`,
    insight: `Prioritise ${gaps.weak[0] || 'core concepts'} this week to unlock milestone milestones faster.`
  };
}

export async function generateRoadmap(context) {
  try {
    const res = await fetch(`${BASE_URL}/roadmap/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(context)
    });
    if (res.ok) {
      const data = await res.json();
      return data;
    }
  } catch (err) {}

  await delay(400);
  return {
    roadmap: JSON.parse(JSON.stringify(MOCK_ROADMAP_12WEEKS)),
    isRealGemini: false,
    offlineMode: true
  };
}

export async function adaptRoadmap(context, miniScore = 2) {
  try {
    const res = await fetch(`${BASE_URL}/roadmap/adapt`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...context, miniScore })
    });
    if (res.ok) {
      const data = await res.json();
      return data;
    }
  } catch (err) {}

  await delay(400);
  const changes = [
    'Reinforced Statistics & SQL exercises in Weeks 4-6',
    'Added practical query optimization tasks',
    'Updated project recommendation to match your pace'
  ];

  return {
    changes,
    updatedGaps: {
      strong: ['Python', 'SQL'],
      weak: ['Statistics'],
      missing: []
    },
    insight: 'Your milestone check showed great improvement in SQL queries. Keep this momentum into Weeks 4-6.',
    isRealGemini: false,
    offlineMode: true
  };
}

export async function mentorChat({ message, context }) {
  try {
    const res = await fetch(`${BASE_URL}/agent/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, context })
    });
    if (res.ok) {
      const data = await res.json();
      return data;
    }
  } catch (err) {}

  await delay(400);
  const lower = (message || '').toLowerCase();
  let reply = MOCK_MENTOR_REPLY.reply;
  let suggestAdapt = false;
  let quickReplies = MOCK_MENTOR_REPLY.quickReplies;

  if (lower.includes('stuck') || lower.includes('confused') || lower.includes('behind')) {
    reply = "It's completely normal to feel stuck on new concepts. Let's recalibrate your roadmap or break this milestone into smaller daily tasks.";
    suggestAdapt = true;
    quickReplies = ["Re-check my plan", "Explain this task", "Give me a hint"];
  } else if (lower.includes('hint') || context?.currentPage === '/assessment') {
    reply = "Hint: Focus on the core definition and eliminate options that assume infinite memory or synchronous blocking.";
    quickReplies = ["Give another hint", "Explain the concept", "I'll try answering"];
  } else if (lower.includes('why this match') || context?.currentPage === '/careers') {
    reply = `This career aligns with your interest in ${context?.profile?.interests?.slice(0, 2)?.join(' and ') || 'technology'} and builds upon your existing foundations.`;
    quickReplies = ["Compare top 2", "What will I learn?", "Show key skills"];
  } else if (lower.includes('interview')) {
    reply = "For interview preparation, focus on writing clean solutions, explaining time complexity upfront, and discussing trade-offs.";
    quickReplies = ["Mock technical question", "What to expect?", "Summarise my progress"];
  }

  return {
    reply,
    suggestAdapt,
    quickReplies,
    isRealGemini: false,
    offlineMode: true
  };
}

/**
 * Backend Database API client
 * Handles communication with the Express/SQLite backend.
 * All functions return null or false on failure to allow silent localStorage fallback.
 */
export const studentApi = {
  // POST /api/student body: { id, name, state }
  async upsertStudent(id, name, state) {
    try {
      const res = await fetch(`${BASE_URL}/student`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, name, state })
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (e) {
      // Silently fall back
      return null;
    }
  },

  // GET /api/student/:id
  async getStudent(id) {
    try {
      const res = await fetch(`${BASE_URL}/student/${id}`);
      if (!res.ok) return null;
      return await res.json(); // { state }
    } catch (e) {
      return null;
    }
  },

  // PUT /api/student/:id/state body: { state }
  async updateState(id, state) {
    try {
      const res = await fetch(`${BASE_URL}/student/${id}/state`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ state })
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (e) {
      return null;
    }
  },

  // POST /api/student/:id/assessment body: { type, scores, askedQuestions }
  async saveAssessment(id, { type, scores, askedQuestions }) {
    try {
      const res = await fetch(`${BASE_URL}/student/${id}/assessment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, scores, askedQuestions })
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (e) {
      return null;
    }
  },

  // GET /api/student/:id/assessments
  async getAssessments(id) {
    try {
      const res = await fetch(`${BASE_URL}/student/${id}/assessments`);
      if (!res.ok) return [];
      return await res.json();
    } catch (e) {
      return [];
    }
  }
};
