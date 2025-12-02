// src/server.js

const express = require('express');
const cors = require('cors');

const app = express();
const port = 3000;

// Enable CORS so frontend (React) can call this API
app.use(cors());

// Root route
app.get('/', (req, res) => {
  res.send('Hello World!');
});

// Time route
app.get('/time', (req, res) => {
  const now = new Date();
  res.send(`Current time is: ${now.toLocaleString()}`);
});

// Start server
app.listen(port, () => {
  console.log(`✅ Server running at http://localhost:${port}`);
});