const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.resolve(__dirname, '..', 'lockin.db');
const db = new Database(dbPath);

// Enable WAL mode for high performance
db.pragma('journal_mode = WAL');

// 1. Create students table
db.exec(`
  CREATE TABLE IF NOT EXISTS students (
    id TEXT PRIMARY KEY,
    name TEXT,
    state_json TEXT,
    created_at TEXT,
    updated_at TEXT
  )
`);

// 2. Create assessments table
db.exec(`
  CREATE TABLE IF NOT EXISTS assessments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id TEXT,
    type TEXT,
    scores_json TEXT,
    asked_questions_json TEXT,
    created_at TEXT,
    FOREIGN KEY(student_id) REFERENCES students(id)
  )
`);

module.exports = db;
