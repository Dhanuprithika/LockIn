async function runTests() {
  const tests = [];

  // 1. GET /api/health
  try {
    const res = await fetch('http://localhost:5000/api/health');
    const data = await res.json();
    tests.push({ test: 'GET /api/health', status: res.status, ok: data.ok === true, data });
  } catch (e) {
    tests.push({ test: 'GET /api/health', error: e.message });
  }

  // 2. POST /api/careers/recommend
  try {
    const res = await fetch('http://localhost:5000/api/careers/recommend', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ interests: ['AI', 'Python'], skills: [{ name: 'Python', level: 'Beginner' }] })
    });
    const data = await res.json();
    const valid = data.recommendations?.length === 3 && data.recommendations[0].role && data.recommendations[0].matchPercent;
    tests.push({ test: 'POST /api/careers/recommend', status: res.status, ok: !!valid, count: data.recommendations?.length, offlineMode: data.offlineMode });
  } catch (e) {
    tests.push({ test: 'POST /api/careers/recommend', error: e.message });
  }

  // 3. POST /api/assessment/generate (Call twice to verify different questions)
  try {
    const res1 = await fetch('http://localhost:5000/api/assessment/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ context: { targetRole: 'AI/ML Engineer' }, count: 10 })
    });
    const data1 = await res1.json();
    const ids1 = (data1.questions || []).map(q => q.id);

    const res2 = await fetch('http://localhost:5000/api/assessment/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ context: { targetRole: 'AI/ML Engineer', askedIds: ids1 }, count: 10 })
    });
    const data2 = await res2.json();
    const ids2 = (data2.questions || []).map(q => q.id);

    const differing = ids1.join(',') !== ids2.join(',');
    tests.push({ test: 'POST /api/assessment/generate (differing calls)', ok: ids1.length === 10 && ids2.length === 10 && differing, count1: ids1.length, count2: ids2.length, differing });
  } catch (e) {
    tests.push({ test: 'POST /api/assessment/generate', error: e.message });
  }

  // 4. POST /api/assessment/analyse
  try {
    const sampleQuestions = [
      { id: 'q1', skill: 'Python', correctIndex: 0 },
      { id: 'q2', skill: 'Python', correctIndex: 1 },
      { id: 'q3', skill: 'SQL', correctIndex: 2 }
    ];
    const sampleAnswers = { q1: 0, q2: 1, q3: 0 };
    const res = await fetch('http://localhost:5000/api/assessment/analyse', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ questions: sampleQuestions, answers: sampleAnswers })
    });
    const data = await res.json();
    const pyScore = data.skillScores?.find(s => s.skill === 'Python');
    const sqlScore = data.skillScores?.find(s => s.skill === 'SQL');
    const valid = pyScore?.status === 'strong' && sqlScore?.status === 'missing' && data.overallScore === 2;
    tests.push({ test: 'POST /api/assessment/analyse', ok: !!valid, overallScore: data.overallScore, pyStatus: pyScore?.status, sqlStatus: sqlScore?.status });
  } catch (e) {
    tests.push({ test: 'POST /api/assessment/analyse', error: e.message });
  }

  // 5. POST /api/roadmap/generate
  try {
    const res = await fetch('http://localhost:5000/api/roadmap/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ timelineWeeks: 12, weeklyHours: 15, targetRole: 'Data Scientist' })
    });
    const data = await res.json();
    const valid = Array.isArray(data.roadmap?.milestones) && data.roadmap.milestones.length > 0;
    tests.push({ test: 'POST /api/roadmap/generate', ok: !!valid, milestoneCount: data.roadmap?.milestones?.length });
  } catch (e) {
    tests.push({ test: 'POST /api/roadmap/generate', error: e.message });
  }

  // 6. POST /api/roadmap/adapt (miniScore 1/3 vs 3/3)
  try {
    const res1 = await fetch('http://localhost:5000/api/roadmap/adapt', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ miniScore: 1 })
    });
    const data1 = await res1.json();

    const res2 = await fetch('http://localhost:5000/api/roadmap/adapt', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ miniScore: 3 })
    });
    const data2 = await res2.json();

    const hasRevision = data1.changes?.some(c => c.toLowerCase().includes('reinforcement') || c.toLowerCase().includes('revision') || c.toLowerCase().includes('extended'));
    const hasShortened = data2.changes?.some(c => c.toLowerCase().includes('accelerated') || c.toLowerCase().includes('shortened'));
    tests.push({ test: 'POST /api/roadmap/adapt (1/3 vs 3/3)', ok: hasRevision && hasShortened, hasRevision, hasShortened });
  } catch (e) {
    tests.push({ test: 'POST /api/roadmap/adapt', error: e.message });
  }

  // 7. POST /api/agent/chat
  try {
    const res = await fetch('http://localhost:5000/api/agent/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: "I'm stuck on this task", context: { currentPage: '/roadmap' } })
    });
    const data = await res.json();
    const valid = data.reply && data.suggestAdapt === true && Array.isArray(data.quickReplies);
    tests.push({ test: 'POST /api/agent/chat', ok: !!valid, replySample: data.reply.substring(0, 40) + '...', suggestAdapt: data.suggestAdapt });
  } catch (e) {
    tests.push({ test: 'POST /api/agent/chat', error: e.message });
  }

  console.log(JSON.stringify(tests, null, 2));
}

runTests();
