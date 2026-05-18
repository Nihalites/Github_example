// routes/protected.js - Protected route example
//
// GET /protected → returns dashboard data only if a valid JWT is provided
// This route demonstrates how to guard endpoints with the verifyToken middleware.

const express = require('express');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

// ─── GET /protected ───────────────────────────────────────────────────────────
// Only accessible with a valid Bearer token in the Authorization header.
// This simulates a real protected resource like a teacher's dashboard data.
router.get('/', verifyToken, (req, res) => {
  // req.user is populated by verifyToken middleware
  const { id, name, email } = req.user;

  return res.status(200).json({
    message: `Welcome to your dashboard, ${name}!`,
    data: {
      userId: id,
      email,
      role: 'Teacher',
      dashboardStats: {
        lessonsCreated: 12,
        studentsEnrolled: 48,
        averageScore: '87%',
        lastActivity: new Date().toISOString(),
      },
      recentNotes: [
        {
          id: 1,
          title: 'Introduction to Photosynthesis',
          subject: 'Biology',
          updatedAt: '2026-05-17T08:30:00Z',
        },
        {
          id: 2,
          title: 'Linear Equations - Practice Set',
          subject: 'Mathematics',
          updatedAt: '2026-05-16T14:00:00Z',
        },
        {
          id: 3,
          title: 'The French Revolution - Key Events',
          subject: 'History',
          updatedAt: '2026-05-15T10:00:00Z',
        },
      ],
    },
  });
});

module.exports = router;
