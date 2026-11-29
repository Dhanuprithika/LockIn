require('dotenv').config({ path: require('path').join(__dirname, '.env') });
const express = require('express');
const cors = require('cors');
const { initDB } = require('./db/database');
const apiRoutes = require('./routes/api');

// Problem 1: Log only booleans for ENV check
console.log(`ENV check: DATABASE_URL set = ${!!process.env.DATABASE_URL}, GEMINI_API_KEY set = ${!!process.env.GEMINI_API_KEY}, GEMINI_MODEL = ${process.env.GEMINI_MODEL || 'gemini-2.5-flash'}`);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// API Routes
app.use('/api', apiRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'lockin-backend' });
});

// Start DB connection & initialize tables, but keep server running regardless of DB state
initDB();

app.listen(PORT, () => {
  console.log(`LockIn backend server listening on http://localhost:${PORT}`);
});

module.exports = app;
