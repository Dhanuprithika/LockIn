const express = require('express');
const router = express.Router();
const db = require('../db/database');

// Prepared statements for students
const checkStudentStmt = db.prepare('SELECT id FROM students WHERE id = ?');
const getStudentStmt = db.prepare('SELECT state_json FROM students WHERE id = ?');
const upsertStudentStmt = db.prepare(`
  INSERT INTO students (id, name, state_json, created_at, updated_at)
  VALUES (@id, @name, @state_json, @created_at, @updated_at)
  ON CONFLICT(id) DO UPDATE SET
    name = excluded.name,
    state_json = excluded.state_json,
    updated_at = excluded.updated_at
`);
const updateStateStmt = db.prepare(`
  UPDATE students
  SET state_json = @state_json, updated_at = @updated_at
  WHERE id = @id
`);

// Prepared statements for assessments
const insertAssessmentStmt = db.prepare(`
  INSERT INTO assessments (student_id, type, scores_json, asked_questions_json, created_at)
  VALUES (@student_id, @type, @scores_json, @asked_questions_json, @created_at)
`);
const getAssessmentsStmt = db.prepare(`
  SELECT id, student_id, type, scores_json, asked_questions_json, created_at
  FROM assessments
  WHERE student_id = ?
  ORDER BY id DESC
`);

// Helper to check if student exists
function studentExists(id) {
  return !!checkStudentStmt.get(id);
}

// POST /api/student - body: { id, name, state } -> insert or update (upsert)
router.post('/student', (req, res) => {
  try {
    const { id, name, state } = req.body;
    if (!id) {
      return res.status(400).json({ error: 'Missing student id' });
    }

    const now = new Date().toISOString();
    const stateJson = typeof state === 'string' ? state : JSON.stringify(state || {});

    upsertStudentStmt.run({
      id,
      name: name || '',
      state_json: stateJson,
      created_at: now,
      updated_at: now
    });

    return res.json({ ok: true });
  } catch (err) {
    console.error('Error upserting student:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/student/:id -> returns { state } or 404
router.get('/student/:id', (req, res) => {
  try {
    const { id } = req.params;
    const row = getStudentStmt.get(id);
    if (!row) {
      return res.status(404).json({ error: 'Student not found' });
    }

    let stateObj;
    try {
      stateObj = JSON.parse(row.state_json);
    } catch {
      stateObj = row.state_json;
    }

    return res.json({ state: stateObj });
  } catch (err) {
    console.error('Error fetching student:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// PUT /api/student/:id/state - body: { state } -> updates state_json and updated_at
router.put('/student/:id/state', (req, res) => {
  try {
    const { id } = req.params;
    if (!studentExists(id)) {
      return res.status(404).json({ error: 'Student not found' });
    }

    const { state } = req.body;
    const now = new Date().toISOString();
    const stateJson = typeof state === 'string' ? state : JSON.stringify(state || {});

    updateStateStmt.run({
      id,
      state_json: stateJson,
      updated_at: now
    });

    return res.json({ ok: true });
  } catch (err) {
    console.error('Error updating student state:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/student/:id/assessment - body: { type, scores, askedQuestions } -> inserts row
router.post('/student/:id/assessment', (req, res) => {
  try {
    const { id } = req.params;
    if (!studentExists(id)) {
      return res.status(404).json({ error: 'Student not found' });
    }

    const { type, scores, askedQuestions } = req.body;
    const now = new Date().toISOString();

    const scoresJson = typeof scores === 'string' ? scores : JSON.stringify(scores || {});
    const askedQuestionsJson = typeof askedQuestions === 'string'
      ? askedQuestions
      : JSON.stringify(askedQuestions || []);

    const result = insertAssessmentStmt.run({
      student_id: id,
      type: type || 'initial',
      scores_json: scoresJson,
      asked_questions_json: askedQuestionsJson,
      created_at: now
    });

    return res.json({ ok: true, id: result.lastInsertRowid });
  } catch (err) {
    console.error('Error inserting assessment:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/student/:id/assessments -> returns all rows for that student, newest first
router.get('/student/:id/assessments', (req, res) => {
  try {
    const { id } = req.params;
    if (!studentExists(id)) {
      return res.status(404).json({ error: 'Student not found' });
    }

    const rows = getAssessmentsStmt.all(id);
    const parsed = rows.map((r) => {
      let scores = r.scores_json;
      let askedQuestions = r.asked_questions_json;
      try { scores = JSON.parse(r.scores_json); } catch {}
      try { askedQuestions = JSON.parse(r.asked_questions_json); } catch {}
      return {
        id: r.id,
        student_id: r.student_id,
        type: r.type,
        scores,
        askedQuestions,
        created_at: r.created_at
      };
    });

    return res.json(parsed);
  } catch (err) {
    console.error('Error getting student assessments:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
