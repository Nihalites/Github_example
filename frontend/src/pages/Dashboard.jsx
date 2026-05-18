// pages/Dashboard.jsx — Protected dashboard page
//
// This page is only visible to logged-in users (guarded by ProtectedRoute).
// It fetches live data from GET /protected using the stored JWT token.

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchProtectedData } from '../services/api';
import { getToken, getUser } from '../utils/auth';

export default function Dashboard() {
  const user  = getUser();
  const token = getToken();

  const [dashData, setDashData] = useState(null);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState('');

  useEffect(() => {
    async function loadDashboard() {
      try {
        const response = await fetchProtectedData(token);
        setDashData(response.data);
      } catch (err) {
        setError(err.message || 'Failed to load dashboard data.');
      } finally {
        setLoading(false);
      }
    }
    loadDashboard();
  }, [token]);

  // ─── Loading state ───────────────────────────────────────────
  if (loading) {
    return (
      <div className="page-center">
        <div className="text-center">
          <div className="spinner spinner-lg" style={{ margin: '0 auto var(--space-md)' }} />
          <p>Loading your dashboard…</p>
        </div>
      </div>
    );
  }

  // ─── Error state ─────────────────────────────────────────────
  if (error) {
    return (
      <div className="page">
        <div className="container" style={{ maxWidth: 600 }}>
          <div className="alert alert-error">⚠️ {error}</div>
          <Link to="/login" className="btn btn-primary">Go to Login</Link>
        </div>
      </div>
    );
  }

  return (
    <main className="page animate-fade-in-up">
      <div className="container">

        {/* Header */}
        <div style={{ marginBottom: 'var(--space-xl)' }}>
          <div className="section-tag">🛡️ Protected Page</div>
          <h1>
            Welcome, <span className="text-gradient">{user?.name}</span>!
            {dashData?.role && (
              <span className="note-badge" style={{ marginLeft: '16px', verticalAlign: 'middle', fontSize: '1rem', padding: '6px 14px' }}>
                🧑‍🏫 {dashData.role}
              </span>
            )}
          </h1>
          <p style={{ marginTop: 'var(--space-sm)' }}>
            You are viewing a protected route. This data was returned by{' '}
            <code style={{ color: 'var(--color-primary)', fontSize: '0.9em' }}>GET /protected</code>{' '}
            using your JWT token.
          </p>
        </div>

        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value">{dashData?.dashboardStats?.lessonsCreated ?? '—'}</div>
            <div className="stat-label">Lessons Created</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{dashData?.dashboardStats?.studentsEnrolled ?? '—'}</div>
            <div className="stat-label">Students Enrolled</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{dashData?.dashboardStats?.averageScore ?? '—'}</div>
            <div className="stat-label">Average Score</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">🟢</div>
            <div className="stat-label">API Status</div>
          </div>
        </div>

        {/* Recent Notes */}
        <div style={{ marginTop: 'var(--space-xl)' }}>
          <h3 style={{ marginBottom: 'var(--space-md)' }}>📝 Recent Notes</h3>
          <div className="notes-list">
            {dashData?.recentNotes?.map((note) => (
              <div key={note.id} className="note-item">
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4 }}>
                    {note.title}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Updated: {new Date(note.updatedAt).toLocaleDateString()}
                  </div>
                </div>
                <span className="note-badge">{note.subject}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Link to raw protected data */}
        <div style={{ marginTop: 'var(--space-xl)' }}>
          <Link to="/protected" className="btn btn-ghost" id="view-raw-data-btn">
            View Raw Protected API Response →
          </Link>
        </div>

      </div>
    </main>
  );
}
