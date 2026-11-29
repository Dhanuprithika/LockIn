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
  await delay();
  return {
    recommendations: MOCK_RECOMMENDATIONS
  };
}

export async function generateAssessment(context, count = 10) {
  await delay();
  return {
    questions: MOCK_QUESTIONS.slice(0, count)
  };
}

export async function analyseGaps(context, questions, answers) {
  await delay();
  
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
    else if (ratio >= 0.3) status = 'weak';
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
  await delay();
  return {
    roadmap: JSON.parse(JSON.stringify(MOCK_ROADMAP_12WEEKS))
  };
}

export async function adaptRoadmap(context, miniScore = 2) {
  await delay();
  
  // Adapt remaining milestones only (milestone 1 is completed)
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
    insight: 'Your milestone check showed great improvement in SQL queries. Keep this momentum into Weeks 4-6.'
  };
}

export async function mentorChat({ message, context }) {
  await delay();
  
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
    quickReplies
  };
}
