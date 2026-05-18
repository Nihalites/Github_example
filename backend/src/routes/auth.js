// routes/auth.js - Authentication routes
//
// POST /auth/register  → create a new user account
// POST /auth/login     → verify credentials and return a JWT
// GET  /auth/me        → return the logged-in user's profile (protected)

const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const { findByEmail, findById, createUser } = require('../models/user');
const { verifyToken, JWT_SECRET } = require('../middleware/auth');

const router = express.Router();

// ─── POST /auth/register ──────────────────────────────────────────────────────
// Creates a new user. Rejects if the email is already taken.
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // 1. Validate required fields
    if (!name || !email || !password) {
      return res.status(400).json({
        error: 'All fields are required: name, email, password',
      });
    }

    // 2. Basic email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    // 3. Password length check
    if (password.length < 6) {
      return res.status(400).json({
        error: 'Password must be at least 6 characters long',
      });
    }

    // 4. Check for duplicate email
    const existingUser = findByEmail(email);
    if (existingUser) {
      return res.status(409).json({ error: 'Email is already registered' });
    }

    // 5. Hash the password before storing (saltRounds = 10)
    const hashedPassword = await bcrypt.hash(password, 10);

    // 6. Save user to in-memory store
    const newUser = createUser(name, email, hashedPassword);

    // 7. Respond with the new user (no password)
    return res.status(201).json({
      message: 'Registration successful! You can now log in.',
      user: newUser,
    });
  } catch (err) {
    console.error('Register error:', err.message);
    return res.status(500).json({ error: 'Server error during registration' });
  }
});

// ─── POST /auth/login ─────────────────────────────────────────────────────────
// Verifies credentials and returns a signed JWT token.
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Validate required fields
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // 2. Find the user by email
    const user = findByEmail(email);
    if (!user) {
      // Use a generic message so we don't reveal whether the email exists
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // 3. Compare submitted password against stored hash
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // 4. Create JWT payload (never include sensitive data like password)
    const payload = {
      id: user.id,
      name: user.name,
      email: user.email,
    };

    // 5. Sign the token — expires in 2 hours
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '2h' });

    return res.status(200).json({
      message: 'Login successful!',
      token,
      user: payload,
    });
  } catch (err) {
    console.error('Login error:', err.message);
    return res.status(500).json({ error: 'Server error during login' });
  }
});

// ─── GET /auth/me ─────────────────────────────────────────────────────────────
// Returns the currently logged-in user's profile.
// Requires a valid JWT in the Authorization header.
router.get('/me', verifyToken, (req, res) => {
  // req.user is set by the verifyToken middleware
  const user = findById(req.user.id);

  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  // Return safe user data — explicitly exclude the hashed password
  return res.status(200).json({
    message: 'User profile fetched successfully',
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
    },
  });
});

module.exports = router;
