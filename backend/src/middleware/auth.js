// middleware/auth.js - JWT verification middleware
//
// This middleware is attached to any route that should be protected.
// It reads the Authorization header, validates the JWT, and attaches
// the decoded user payload to req.user for use in route handlers.

const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'edova_demo_secret_key_change_in_production';

/**
 * verifyToken
 *
 * Usage: attach as middleware before any protected route handler.
 *
 * Expects header:  Authorization: Bearer <token>
 *
 * On success → calls next() and sets req.user = { id, name, email }
 * On failure → responds 401 Unauthorized
 */
function verifyToken(req, res, next) {
  // 1. Read the Authorization header
  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    return res.status(401).json({
      error: 'Access denied. No token provided.',
      hint: 'Add an Authorization: Bearer <token> header.',
    });
  }

  // 2. Expect the format "Bearer <token>"
  const parts = authHeader.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') {
    return res.status(401).json({
      error: 'Invalid token format.',
      hint: 'Use format: Authorization: Bearer <token>',
    });
  }

  const token = parts[1];

  // 3. Verify and decode the token
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    // Attach decoded user info to the request object
    req.user = decoded;
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Token has expired. Please log in again.' });
    }
    return res.status(401).json({ error: 'Invalid token. Please log in again.' });
  }
}

module.exports = { verifyToken, JWT_SECRET };
