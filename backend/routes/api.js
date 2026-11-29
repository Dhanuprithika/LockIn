const express = require('express');
const router = express.Router();
const { pool } = require('../db/database');
const gemini = require('../services/geminiService');

// ==========================================
// 1. Health check: GET /api/health
// ==========================================
router.get('/health', (req, res) => {
  res.json({
    ok: true,
    status: 'healthy',
    database: pool ? 'connected' : 'disconnected',
    gemini: gemini.isGeminiConfigured ? 'enabled' : 'offline_fallback'
  });
});

// ==========================================
// Mock Data Banks for Fallbacks & Question Pool
// ==========================================
const MOCK_CAREERS = [
  {
    role: 'AI/ML Engineer',
    matchPercent: 92,
    reason: 'You like AI and already know Python.',
    topSkills: ['Python', 'PyTorch', 'Data Pipelines', 'Model Serving']
  },
  {
    role: 'Data Scientist',
    matchPercent: 84,
    reason: 'Strong maths interest and Python base.',
    topSkills: ['Statistics', 'Python', 'SQL', 'Predictive Modeling']
  },
  {
    role: 'Full Stack Developer',
    matchPercent: 61,
    reason: 'You know HTML and CSS already.',
    topSkills: ['React', 'JavaScript', 'Node.js', 'PostgreSQL']
  }
];

const QUESTION_BANK = [
  // Python (10)
  { id: 'py1', skill: 'Python', difficulty: 'medium', question: 'What is the average time complexity of looking up a key in a standard Python dictionary?', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n^2)'], correctIndex: 0 },
  { id: 'py2', skill: 'Python', difficulty: 'fundamentals', question: 'Which built-in function returns an iterator of tuples pairing elements from each iterable?', options: ['map()', 'zip()', 'enumerate()', 'filter()'], correctIndex: 1 },
  { id: 'py3', skill: 'Python', difficulty: 'hard', question: 'How are function arguments passed in Python?', options: ['Pass by value only', 'Pass by reference only', 'Pass by assignment (object reference)', 'Pass by copy'], correctIndex: 2 },
  { id: 'py4', skill: 'Python', difficulty: 'fundamentals', question: 'What is the fundamental difference between a list and a tuple in Python?', options: ['Lists are immutable, tuples are mutable', 'Lists are mutable, tuples are immutable', 'Lists cannot store multiple data types', 'Tuples cannot be indexed'], correctIndex: 1 },
  { id: 'py5', skill: 'Python', difficulty: 'medium', question: 'What keyword turns a standard Python function into a generator?', options: ['yield', 'generate', 'return', 'next'], correctIndex: 0 },
  { id: 'py6', skill: 'Python', difficulty: 'hard', question: 'Which Python mechanism is responsible for preventing multiple native threads from executing Python bytecodes at once?', options: ['Garbage Collector (GC)', 'Global Interpreter Lock (GIL)', 'Process Lock (PL)', 'Asyncio Event Loop'], correctIndex: 1 },
  { id: 'py7', skill: 'Python', difficulty: 'fundamentals', question: 'What does the *args and **kwargs syntax in a function definition allow?', options: ['Variable positional arguments and variable keyword arguments', 'Pointer dereferencing and address assignment', 'Mandatory keyword arguments and type constraints', 'Mathematical multiplication and power operations'], correctIndex: 0 },
  { id: 'py8', skill: 'Python', difficulty: 'fundamentals', question: 'What is the output of [i * 2 for i in range(4) if i % 2 == 0]?', options: ['[0, 2, 4, 6]', '[0, 4]', '[2, 6]', '[0, 2]'], correctIndex: 1 },
  { id: 'py9', skill: 'Python', difficulty: 'fundamentals', question: 'In Python, what is the purpose of the __init__ method in a class?', options: ['To initialize an instance of the class', 'To destroy an object and free memory', 'To create a static method', 'To import parent class modules'], correctIndex: 0 },
  { id: 'py10', skill: 'Python', difficulty: 'hard', question: 'What happens when you use a mutable default argument like def append_to(item, target=[])?', options: ['A new list is created each time the function is invoked', 'The same list is reused across successive invocations', 'Python throws a TypeError at definition time', 'The argument becomes read-only'], correctIndex: 1 },

  // Statistics (10)
  { id: 'stat1', skill: 'Statistics', difficulty: 'medium', question: 'What does the p-value in a hypothesis test represent?', options: ['The probability that the null hypothesis is true', 'The probability of observing data at least as extreme assuming the null hypothesis is true', 'The probability that the alternative hypothesis is false', 'The standard error of the observed sample'], correctIndex: 1 },
  { id: 'stat2', skill: 'Statistics', difficulty: 'fundamentals', question: 'Which measure of central tendency is least sensitive to extreme outliers?', options: ['Mean', 'Median', 'Mode', 'Midrange'], correctIndex: 1 },
  { id: 'stat3', skill: 'Statistics', difficulty: 'fundamentals', question: 'If two events A and B are independent, what is the probability P(A and B)?', options: ['P(A) + P(B)', 'P(A) * P(B)', 'P(A) / P(B)', 'P(A) + P(B) - P(A or B)'], correctIndex: 1 },
  { id: 'stat4', skill: 'Statistics', difficulty: 'medium', question: 'According to the Central Limit Theorem, what distribution does the sample mean approach as sample size n grows large?', options: ['Uniform distribution', 'Normal distribution', 'Poisson distribution', 'Exponential distribution'], correctIndex: 1 },
  { id: 'stat5', skill: 'Statistics', difficulty: 'hard', question: 'What constitutes a Type I error in statistical hypothesis testing?', options: ['Rejecting a true null hypothesis (False Positive)', 'Failing to reject a false null hypothesis (False Negative)', 'Calculating the standard deviation incorrectly', 'Selecting an unrepresentative sample'], correctIndex: 0 },
  { id: 'stat6', skill: 'Statistics', difficulty: 'fundamentals', question: 'What is the relationship between Variance and Standard Deviation?', options: ['Standard Deviation is the square root of Variance', 'Variance is the square root of Standard Deviation', 'They are identical quantities measured in different units', 'Variance is twice the Standard Deviation'], correctIndex: 0 },
  { id: 'stat7', skill: 'Statistics', difficulty: 'fundamentals', question: 'In a standard normal distribution (Z-distribution), what are the mean and standard deviation?', options: ['Mean = 0, Std Dev = 1', 'Mean = 1, Std Dev = 0', 'Mean = 0, Std Dev = 0', 'Mean = 100, Std Dev = 15'], correctIndex: 0 },
  { id: 'stat8', skill: 'Statistics', difficulty: 'medium', question: 'What does a Pearson correlation coefficient of -0.85 indicate?', options: ['A strong negative linear relationship between two variables', 'A weak negative relationship between two variables', 'That one variable causes the other to decrease', 'No linear relationship between the variables'], correctIndex: 0 },
  { id: 'stat9', skill: 'Statistics', difficulty: 'hard', question: 'What does Bayes theorem allow us to calculate?', options: ['Posterior probability from prior probability and likelihood', 'The sample size needed for an A/B test', 'The variance of an unknown population', 'The median of a continuous distribution'], correctIndex: 0 },
  { id: 'stat10', skill: 'Statistics', difficulty: 'fundamentals', question: 'What is the interquartile range (IQR)?', options: ['The difference between the 75th percentile (Q3) and the 25th percentile (Q1)', 'The difference between the maximum and minimum values in the sample', 'The average distance between the median and mean', 'The range encompassing 95% of data points'], correctIndex: 0 },

  // SQL (10)
  { id: 'sql1', skill: 'SQL', difficulty: 'fundamentals', question: 'What is the primary difference between WHERE and HAVING clauses in SQL?', options: ['WHERE filters rows before aggregation; HAVING filters groups after aggregation', 'WHERE only works with numbers; HAVING only works with strings', 'HAVING is evaluated before FROM and WHERE', 'WHERE can be used with GROUP BY but HAVING cannot'], correctIndex: 0 },
  { id: 'sql2', skill: 'SQL', difficulty: 'fundamentals', question: 'Which SQL constraint uniquely identifies each record and does not allow NULL values?', options: ['FOREIGN KEY', 'UNIQUE', 'PRIMARY KEY', 'CHECK'], correctIndex: 2 },
  { id: 'sql3', skill: 'SQL', difficulty: 'fundamentals', question: 'What does a LEFT OUTER JOIN return?', options: ['Only records that have matching keys in both tables', 'All records from the left table, and matched values from the right table (NULL when no match)', 'All records from the right table only', 'A Cartesian product of all rows'], correctIndex: 1 },
  { id: 'sql4', skill: 'SQL', difficulty: 'medium', question: 'What is the difference between UNION and UNION ALL in SQL?', options: ['UNION removes duplicate rows; UNION ALL retains all duplicates', 'UNION ALL removes duplicate rows; UNION retains all duplicates', 'UNION only works on tables with numeric columns', 'UNION ALL performs an automatic sorting operation'], correctIndex: 0 },
  { id: 'sql5', skill: 'SQL', difficulty: 'hard', question: 'Which window function assigns a rank with no gaps in ranking values for ties?', options: ['RANK()', 'DENSE_RANK()', 'ROW_NUMBER()', 'NTILE()'], correctIndex: 1 },
  { id: 'sql6', skill: 'SQL', difficulty: 'medium', question: 'Which SQL statement is used to remove all rows from a table quickly without logging individual row deletions?', options: ['DROP TABLE', 'TRUNCATE TABLE', 'DELETE ALL', 'REMOVE FROM'], correctIndex: 1 },
  { id: 'sql7', skill: 'SQL', difficulty: 'medium', question: 'What does an INDEX on a database table do?', options: ['Speeds up data retrieval operations at the cost of additional storage and slower writes', 'Ensures data encryption on disk for sensitive fields', 'Automatically normalizes the table schema to 3NF', 'Prevents any duplicate rows from ever being inserted'], correctIndex: 0 },
  { id: 'sql8', skill: 'SQL', difficulty: 'fundamentals', question: 'How do you check for missing values in SQL?', options: ['WHERE column = NULL', 'WHERE column IS NULL', 'WHERE column == NIL', 'WHERE ISNULL(column) = FALSE'], correctIndex: 1 },
  { id: 'sql9', skill: 'SQL', difficulty: 'hard', question: 'What does the ACID property in relational databases stand for?', options: ['Atomicity, Consistency, Isolation, Durability', 'Accuracy, Concurrency, Integrity, Dependability', 'Asynchronous, Cached, Indexed, Distributed', 'Authorization, Control, Identification, Delegation'], correctIndex: 0 },
  { id: 'sql10', skill: 'SQL', difficulty: 'hard', question: 'What is a Common Table Expression (CTE) in SQL defined with?', options: ['WITH keyword', 'CREATE VIEW keyword', 'USING keyword', 'DECLARE keyword'], correctIndex: 0 }
];

function shuffleArray(arr) {
  const array = [...arr];
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// ==========================================
// 2. AI Call 1: POST /api/careers/recommend
// ==========================================
router.post('/careers/recommend', async (req, res) => {
  const context = req.body || {};
  let recommendations = null;
  let source = 'fallback';
  let fallbackReason = null;

  if (gemini.isGeminiConfigured) {
    const prompt = `You are an expert career counselor. Given this student profile:
${JSON.stringify(context, null, 2)}
Recommend top 3 career tracks. Return a JSON object with this exact schema:
{
  "recommendations": [
    {
      "role": "string",
      "matchPercent": number,
      "reason": "string (one concise line)",
      "topSkills": ["string", "string", "string", "string"]
    }
  ]
}`;
    const { data, error } = await gemini.generateJSONWithRetry(prompt);
    if (data?.recommendations && Array.isArray(data.recommendations) && data.recommendations.length >= 3) {
      recommendations = data.recommendations.slice(0, 3);
      source = 'gemini';
    } else {
      fallbackReason = error || 'Invalid recommendation schema from Gemini';
    }
  } else {
    fallbackReason = 'GEMINI_API_KEY is not set or client uninitialized';
  }

  if (!recommendations) {
    recommendations = MOCK_CAREERS;
  }

  console.log(`[AI] careers/recommend -> ${source}${fallbackReason ? ` (Reason: ${fallbackReason})` : ''}`);

  return res.json({
    recommendations,
    source,
    fallbackReason,
    offlineMode: source === 'fallback'
  });
});

// ==========================================
// 3. AI Call 2: POST /api/assessment/generate
// ==========================================
router.post('/assessment/generate', async (req, res) => {
  const { context = {}, count = 10 } = req.body;
  const askedIds = new Set();

  if (Array.isArray(context.askedQuestions)) {
    context.askedQuestions.forEach(q => askedIds.add(typeof q === 'string' ? q : q.id));
  }
  if (Array.isArray(context.askedIds)) {
    context.askedIds.forEach(id => askedIds.add(id));
  }

  let questions = null;
  let source = 'fallback';
  let fallbackReason = null;

  if (gemini.isGeminiConfigured && context.targetRole) {
    const prompt = `Generate ${count} diverse multiple-choice diagnostic questions to test readiness for the role "${context.targetRole}".
Avoid asking any of these question IDs: ${Array.from(askedIds).join(', ')}.
Output a JSON object with this schema:
{
  "questions": [
    {
      "id": "string",
      "skill": "string",
      "difficulty": "fundamentals" | "medium" | "hard",
      "question": "string",
      "options": ["string", "string", "string", "string"],
      "correctIndex": number (0 to 3)
    }
  ]
}`;
    const { data, error } = await gemini.generateJSONWithRetry(prompt);
    if (data?.questions && Array.isArray(data.questions) && data.questions.length >= count) {
      questions = data.questions.slice(0, count);
      source = 'gemini';
    } else {
      fallbackReason = error || 'Invalid questions schema from Gemini';
    }
  } else {
    fallbackReason = !gemini.isGeminiConfigured ? 'GEMINI_API_KEY is not set' : 'Missing targetRole in context';
  }

  if (!questions) {
    // Dynamic fallback from question bank
    const available = QUESTION_BANK.filter(q => !askedIds.has(q.id));
    const pool = available.length >= count ? available : QUESTION_BANK;

    const bySkill = { Python: [], Statistics: [], SQL: [] };
    pool.forEach(q => {
      if (bySkill[q.skill]) bySkill[q.skill].push(q);
      else bySkill[q.skill] = [q];
    });

    const skills = Object.keys(bySkill);
    const selected = [];
    const basePerSkill = Math.floor(count / skills.length);
    let remainder = count % skills.length;

    skills.forEach(skill => {
      const targetCount = basePerSkill + (remainder > 0 ? 1 : 0);
      if (remainder > 0) remainder--;
      const bucket = shuffleArray(bySkill[skill]);
      selected.push(...bucket.slice(0, targetCount));
    });

    if (selected.length < count) {
      const selectedIds = new Set(selected.map(q => q.id));
      const remaining = shuffleArray(pool.filter(q => !selectedIds.has(q.id)));
      selected.push(...remaining.slice(0, count - selected.length));
    }

    const shuffledQuestions = shuffleArray(selected);
    questions = shuffledQuestions.map(q => {
      const correctOption = q.options[q.correctIndex];
      const shuffledOptions = shuffleArray(q.options);
      return {
        ...q,
        options: shuffledOptions,
        correctIndex: shuffledOptions.indexOf(correctOption)
      };
    });
  }

  console.log(`[AI] assessment/generate -> ${source}${fallbackReason ? ` (Reason: ${fallbackReason})` : ''}`);

  return res.json({
    questions,
    source,
    fallbackReason,
    offlineMode: source === 'fallback'
  });
});

// ==========================================
// 4. AI Call 3: POST /api/assessment/analyse
// ==========================================
router.post('/assessment/analyse', async (req, res) => {
  const { questions = [], answers = {}, context = {} } = req.body;

  let correctCount = 0;
  const skillBreakdown = {};

  questions.forEach(q => {
    const skill = q.skill || 'General';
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
    strong: skillScores.filter(s => s.status === 'strong').map(s => s.skill),
    weak: skillScores.filter(s => s.status === 'weak').map(s => s.skill),
    missing: skillScores.filter(s => s.status === 'missing').map(s => s.skill)
  };

  let insight = `Prioritise ${gaps.weak[0] || 'core concepts'} this week to unlock milestone milestones faster.`;
  let source = 'fallback';
  let fallbackReason = null;

  if (gemini.isGeminiConfigured) {
    const prompt = `Analyze this assessment diagnostic for a student aiming for "${context.targetRole || 'Software Engineer'}":
Score: ${correctCount}/${questions.length}
Skill Breakdown: ${JSON.stringify(skillScores)}
Provide a single-sentence encouraging yet actionable insight.`;
    const { data, error } = await gemini.generateText(prompt);
    if (data) {
      insight = data.trim();
      source = 'gemini';
    } else {
      fallbackReason = error || 'Gemini text generation failed';
    }
  } else {
    fallbackReason = 'GEMINI_API_KEY is not set';
  }

  console.log(`[AI] assessment/analyse -> ${source}${fallbackReason ? ` (Reason: ${fallbackReason})` : ''}`);

  return res.json({
    skillScores,
    gaps,
    overallScore: correctCount,
    summary: `You scored ${correctCount}/${questions.length || 10}. Strong in ${gaps.strong.join(', ') || 'foundations'}, but need targeted reinforcement in ${gaps.weak.concat(gaps.missing).join(', ') || 'advanced modules'}.`,
    insight,
    source,
    fallbackReason,
    offlineMode: source === 'fallback'
  });
});

// ==========================================
// 5. AI Call 4: POST /api/roadmap/generate
// ==========================================
router.post('/roadmap/generate', async (req, res) => {
  const { timelineWeeks = 12, weeklyHours = 10, targetRole = 'AI/ML Engineer' } = req.body;

  let roadmap = null;
  let source = 'fallback';
  let fallbackReason = null;

  if (gemini.isGeminiConfigured) {
    const prompt = `Generate a ${timelineWeeks}-week learning roadmap for "${targetRole}" accommodating ${weeklyHours} hours/week.
Output a JSON object with this schema:
{
  "roadmap": {
    "milestones": [
      {
        "id": "m1",
        "number": 1,
        "weeks": "Weeks 1-3",
        "focus": "string",
        "status": "current",
        "tasks": [{ "id": "t1", "title": "string", "hours": "2h", "completed": false }],
        "projectOptions": [{ "id": "p1", "title": "string", "desc": "string", "level": "Beginner", "deliverables": ["string"] }]
      }
    ]
  }
}`;
    const { data, error } = await gemini.generateJSONWithRetry(prompt);
    if (data?.roadmap?.milestones?.length) {
      roadmap = data.roadmap;
      source = 'gemini';
    } else {
      fallbackReason = error || 'Invalid roadmap schema from Gemini';
    }
  } else {
    fallbackReason = 'GEMINI_API_KEY is not set';
  }

  if (!roadmap) {
    // Calculate milestone distribution matching timelineWeeks and weeklyHours
    const numMilestones = Math.max(3, Math.min(4, Math.floor(timelineWeeks / 3)));
    const weeksPerMilestone = Math.floor(timelineWeeks / numMilestones);

    const milestones = Array.from({ length: numMilestones }, (_, idx) => {
      const num = idx + 1;
      const startWk = idx * weeksPerMilestone + 1;
      const endWk = idx === numMilestones - 1 ? timelineWeeks : (idx + 1) * weeksPerMilestone;
      return {
        id: `m${num}`,
        number: num,
        weeks: `Weeks ${startWk}-${endWk}`,
        focus: num === 1 ? 'Foundations & Tooling' : num === 2 ? 'Core Concepts & Algorithms' : num === 3 ? 'Production Systems & Pipelines' : 'Capstone & Portfolio',
        status: num === 1 ? 'current' : 'upcoming',
        tasks: [
          { id: `t${num}_1`, title: `Master key concepts and syntax (${Math.round(weeklyHours * 0.4)}h)`, hours: `${Math.round(weeklyHours * 0.4)}h`, completed: false },
          { id: `t${num}_2`, title: `Build interactive coding exercises (${Math.round(weeklyHours * 0.3)}h)`, hours: `${Math.round(weeklyHours * 0.3)}h`, completed: false },
          { id: `t${num}_3`, title: `Mini benchmark challenge (${Math.round(weeklyHours * 0.3)}h)`, hours: `${Math.round(weeklyHours * 0.3)}h`, completed: false }
        ],
        projectOptions: [
          { id: `p${num}_1`, title: 'Core Hands-on Project', desc: 'Practical implementation testing milestone concepts', level: 'Intermediate', deliverables: ['GitHub Repo', 'Working Demo'] }
        ]
      };
    });

    roadmap = { milestones };
  }

  console.log(`[AI] roadmap/generate -> ${source}${fallbackReason ? ` (Reason: ${fallbackReason})` : ''}`);

  return res.json({
    roadmap,
    source,
    fallbackReason,
    offlineMode: source === 'fallback'
  });
});

// ==========================================
// 6. AI Call 5: POST /api/roadmap/adapt
// ==========================================
router.post('/roadmap/adapt', async (req, res) => {
  const { miniScore = 2, targetRole, roadmap } = req.body;

  let changes = [];
  let updatedGaps = { strong: ['Python', 'SQL'], weak: ['Statistics'], missing: [] };
  let insight = '';
  let source = 'fallback';
  let fallbackReason = null;

  if (gemini.isGeminiConfigured) {
    const prompt = `Student aiming for "${targetRole || 'Software Engineer'}" took a milestone quiz and scored ${miniScore}/3.
Adapt their remaining roadmap.
${miniScore <= 1 ? 'Because their score is 1/3 (or lower), add a revision/reinforcement milestone or tasks to strengthen weak topics before proceeding.' : ''}
${miniScore >= 3 ? 'Because their score is 3/3, accelerate the timeline and shorten the plan by skipping duplicate basics.' : ''}
Return a JSON object with:
{
  "changes": ["string explaining the change (e.g. revision milestone added or accelerated)"],
  "updatedGaps": { "strong": ["string"], "weak": ["string"], "missing": ["string"] },
  "insight": "string"
}`;
    const { data, error } = await gemini.generateJSONWithRetry(prompt);
    if (data?.changes && Array.isArray(data.changes)) {
      changes = data.changes;
      if (data.updatedGaps) updatedGaps = data.updatedGaps;
      if (data.insight) insight = data.insight;
      source = 'gemini';
    } else {
      fallbackReason = error || 'Invalid adaptation schema from Gemini';
    }
  } else {
    fallbackReason = 'GEMINI_API_KEY is not set';
  }

  if (source === 'fallback') {
    if (miniScore <= 1) {
      changes = [
        'Inserted targeted reinforcement module before next milestone',
        'Added guided concept walkthroughs and foundational exercises',
        'Extended milestone schedule by 1 week to ensure mastery'
      ];
      insight = 'We noticed some foundational areas need review. We have added reinforcement tasks to ensure you succeed.';
    } else if (miniScore >= 3) {
      changes = [
        'Accelerated timeline: skipped redundant introductory exercises',
        'Promoted advanced capstone tasks into upcoming milestone',
        'Shortened overall plan duration by 1 week'
      ];
      insight = 'Outstanding work! You scored 3/3 on your milestone check. We have streamlined your schedule to advance faster.';
    } else {
      changes = [
        'Reinforced Statistics & SQL exercises in upcoming weeks',
        'Added practical query optimization tasks',
        'Balanced project recommendation to match your pace'
      ];
      insight = 'Good milestone progress. Upcoming modules have been calibrated to your steady pace.';
    }
  }

  console.log(`[AI] roadmap/adapt -> ${source}${fallbackReason ? ` (Reason: ${fallbackReason})` : ''}`);

  return res.json({
    changes,
    updatedGaps,
    insight,
    source,
    fallbackReason,
    offlineMode: source === 'fallback'
  });
});

// ==========================================
// 7. AI Call 6: POST /api/agent/chat
// ==========================================
router.post('/agent/chat', async (req, res) => {
  const { message = '', context = {} } = req.body;
  const lower = (message || '').toLowerCase();

  let reply = "I'm your LOCKIN career mentor. I can help guide your learning, explain complex topics, or recalibrate your schedule.";
  let suggestAdapt = false;
  let quickReplies = ["What should I do today?", "Summarise my progress", "Interview prep"];
  let source = 'fallback';
  let fallbackReason = null;

  if (gemini.isGeminiConfigured) {
    const prompt = `You are LOCKIN Mentor, an AI career companion for students.
Current student context:
${JSON.stringify(context, null, 2)}
User says: "${message}"
Respond with a concise, encouraging mentor message (max 2-3 sentences).
If user says they are stuck/confused, suggest checking their roadmap.`;

    const { data, error } = await gemini.generateText(prompt);
    if (data) {
      reply = data.trim();
      source = 'gemini';
      if (lower.includes('stuck') || lower.includes('confused') || lower.includes('recalibrate')) {
        suggestAdapt = true;
      }
    } else {
      fallbackReason = error || 'Gemini chat generation failed';
    }
  } else {
    fallbackReason = 'GEMINI_API_KEY is not set';
  }

  if (source === 'fallback') {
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
  }

  console.log(`[AI] agent/chat -> ${source}${fallbackReason ? ` (Reason: ${fallbackReason})` : ''}`);

  return res.json({
    reply,
    suggestAdapt,
    quickReplies,
    source,
    fallbackReason,
    offlineMode: source === 'fallback'
  });
});

// ==========================================
// 8. Database Routes (Students & Assessments)
// ==========================================
async function checkStudentExists(id) {
  if (!pool) return false;
  const result = await pool.query('SELECT id FROM students WHERE id = $1', [id]);
  return result.rows.length > 0;
}

// POST /api/student - upsert
router.post('/student', async (req, res) => {
  if (!pool) {
    return res.status(503).json({ error: 'Database not configured or unavailable' });
  }

  try {
    const { id, name, state } = req.body;
    if (!id) {
      return res.status(400).json({ error: 'Missing student id' });
    }

    const stateJson = typeof state === 'object' ? JSON.stringify(state) : (state || '{}');

    await pool.query(
      `
      INSERT INTO students (id, name, state_json, created_at, updated_at)
      VALUES ($1, $2, $3::jsonb, now(), now())
      ON CONFLICT (id) DO UPDATE SET
        name = EXCLUDED.name,
        state_json = EXCLUDED.state_json,
        updated_at = now();
      `,
      [id, name || '', stateJson]
    );

    return res.json({ ok: true });
  } catch (err) {
    console.error('Error upserting student:', err.message || err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/student/:id
router.get('/student/:id', async (req, res) => {
  if (!pool) {
    return res.status(503).json({ error: 'Database not configured or unavailable' });
  }

  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ error: 'Missing student id' });
    }

    const result = await pool.query('SELECT state_json FROM students WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Student not found' });
    }

    let state = result.rows[0].state_json;
    if (typeof state === 'string') {
      try { state = JSON.parse(state); } catch {}
    }

    return res.json({ state });
  } catch (err) {
    console.error('Error fetching student:', err.message || err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// PUT /api/student/:id/state
router.put('/student/:id/state', async (req, res) => {
  if (!pool) {
    return res.status(503).json({ error: 'Database not configured or unavailable' });
  }

  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ error: 'Missing student id' });
    }

    const exists = await checkStudentExists(id);
    if (!exists) {
      return res.status(404).json({ error: 'Student not found' });
    }

    const { state } = req.body;
    const stateJson = typeof state === 'object' ? JSON.stringify(state) : (state || '{}');

    await pool.query(
      `
      UPDATE students
      SET state_json = $2::jsonb, updated_at = now()
      WHERE id = $1;
      `,
      [id, stateJson]
    );

    return res.json({ ok: true });
  } catch (err) {
    console.error('Error updating student state:', err.message || err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/student/:id/assessment
router.post('/student/:id/assessment', async (req, res) => {
  if (!pool) {
    return res.status(503).json({ error: 'Database not configured or unavailable' });
  }

  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ error: 'Missing student id' });
    }

    const exists = await checkStudentExists(id);
    if (!exists) {
      return res.status(404).json({ error: 'Student not found' });
    }

    const { type, scores, askedQuestions } = req.body;
    const scoresJson = typeof scores === 'object' ? JSON.stringify(scores) : (scores || '{}');
    const askedQuestionsJson = typeof askedQuestions === 'object'
      ? JSON.stringify(askedQuestions)
      : (askedQuestions || '[]');

    const result = await pool.query(
      `
      INSERT INTO assessments (student_id, type, scores_json, asked_questions_json, created_at)
      VALUES ($1, $2, $3::jsonb, $4::jsonb, now())
      RETURNING id;
      `,
      [id, type || 'initial', scoresJson, askedQuestionsJson]
    );

    return res.json({ ok: true, id: result.rows[0].id });
  } catch (err) {
    console.error('Error inserting assessment:', err.message || err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/student/:id/assessments
router.get('/student/:id/assessments', async (req, res) => {
  if (!pool) {
    return res.status(503).json({ error: 'Database not configured or unavailable' });
  }

  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ error: 'Missing student id' });
    }

    const exists = await checkStudentExists(id);
    if (!exists) {
      return res.status(404).json({ error: 'Student not found' });
    }

    const result = await pool.query(
      `
      SELECT id, student_id, type, scores_json, asked_questions_json, created_at
      FROM assessments
      WHERE student_id = $1
      ORDER BY id DESC;
      `,
      [id]
    );

    const rows = result.rows.map((r) => {
      let scores = r.scores_json;
      let askedQuestions = r.asked_questions_json;
      if (typeof scores === 'string') {
        try { scores = JSON.parse(scores); } catch {}
      }
      if (typeof askedQuestions === 'string') {
        try { askedQuestions = JSON.parse(askedQuestions); } catch {}
      }
      return {
        id: r.id,
        student_id: r.student_id,
        type: r.type,
        scores,
        askedQuestions,
        created_at: r.created_at
      };
    });

    return res.json(rows);
  } catch (err) {
    console.error('Error fetching assessments:', err.message || err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
