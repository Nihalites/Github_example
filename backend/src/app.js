// app.js - Express application setup
// Separated from server.js so routes can be tested without starting a real server

const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const protectedRoutes = require('./routes/protected');

const app = express();

// ─── Middleware ───────────────────────────────────────────────────────────────

// Allow requests from the React frontend (localhost:5173 by default with Vite)
app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true,
  })
);

// Parse incoming JSON request bodies
app.use(express.json());

// ─── Routes ───────────────────────────────────────────────────────────────────

// Public auth routes: /auth/register, /auth/login, /auth/me
app.use('/auth', authRoutes);

// Protected routes: /protected
app.use('/protected', protectedRoutes);

// Root health check
app.get('/', (req, res) => {
  res.json({
    message: '🎓 Edova Co Teacher Demo API is running',
    version: '1.0.0',
    endpoints: {
      register: 'POST /auth/register',
      login: 'POST /auth/login',
      me: 'GET /auth/me (requires token)',
      protected: 'GET /protected (requires token)',
    },
  });
});

// ─── 404 Handler ─────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// ─── Global Error Handler ─────────────────────────────────────────────────────
app.use((err, req, res, _next) => {
  console.error('Unhandled error:', err.message);
  res.status(500).json({ error: 'Internal server error' });
});

module.exports = app;
