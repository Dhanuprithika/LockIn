const express = require('express');
const cors = require('cors');
const apiRoutes = require('./routes/api');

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

app.listen(PORT, () => {
  console.log(`LockIn backend server listening on http://localhost:${PORT}`);
});

module.exports = app;
