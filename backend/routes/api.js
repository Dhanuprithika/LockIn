const express = require('express');
const router = express.Router();
const { pool } = require('../db/database');

// Helper to check if a student exists
async function checkStudentExists(id) {
  if (!pool) return false;
  const result = await pool.query('SELECT id FROM students WHERE id = $1', [id]);
  return result.rows.length > 0;
}

// Middleware to ensure DB pool is available
router.use((req, res, next) => {
  if (!pool) {
    return res.status(503).json({ error: 'Database not configured or unavailable' });
  }
  next();
});

// POST /api/student - upsert body: { id, name, state }
router.post('/student', async (req, res) => {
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

// GET /api/student/:id -> { state } or 404
router.get('/student/:id', async (req, res) => {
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

// PUT /api/student/:id/state - update state_json and updated_at = now()
router.put('/student/:id/state', async (req, res) => {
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

// POST /api/student/:id/assessment - insert row: { type, scores, askedQuestions }
router.post('/student/:id/assessment', async (req, res) => {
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

// GET /api/student/:id/assessments - rows for that student, newest first
router.get('/student/:id/assessments', async (req, res) => {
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
