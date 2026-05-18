// pages/ProtectedData.jsx — Raw protected API response page
//
// Shows the exact JWT token in use and the raw JSON returned from
// GET /protected. This makes the auth flow very visible for demo purposes.

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchProtectedData } from '../services/api';
import { getToken, getUser } from '../utils/auth';

export default function ProtectedData() {
  const token = getToken();
  const user  = getUser();

  const [rawData, setRawData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');

  useEffect(() => {
    async function load() {
      try {
        const data = await fetchProtectedData(token);
        setRawData(data);
      } catch (err) {
        setError(err.message || 'Failed to fetch protected data.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [token]);

  if (loading) {
    return (
      <div className="page-center">
        <div className="text-center">
          <div className="spinner spinner-lg" style={{ margin: '0 auto var(--space-md)' }} />
          <p>Fetching protected data…</p>
        </div>
      </div>
    );
  }

  return (
    <main className="page animate-fade-in-up">
      <div className="container" style={{ maxWidth: 800 }}>

        {/* Header */}
        <div style={{ marginBottom: 'var(--space-xl)' }}>
          <div className="section-tag">🔬 API Debug View</div>
          <h1>Protected Data</h1>
          <p style={{ marginTop: 'var(--space-sm)' }}>
            This page calls{' '}
            <code style={{ color: 'var(--color-primary)', fontSize: '0.9em' }}>GET /protected</code>{' '}
            and shows both the JWT token being sent and the raw API response received.
          </p>
        </div>

        {/* Token in use */}
        <div className="card card-sm" style={{ marginBottom: 'var(--space-lg)' }}>
          <h4 style={{ marginBottom: 'var(--space-sm)' }}>
            🪙 Your JWT Token{' '}
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 400 }}>
              (sent as Authorization: Bearer …)
            </span>
          </h4>
          <div className="token-box">{token}</div>
          <p style={{ fontSize: '0.8rem', marginTop: 'var(--space-sm)', color: 'var(--text-muted)' }}>
            This token is stored in localStorage and attached to every protected API request.
            Without it, the server returns <strong style={{ color: 'var(--color-error)' }}>401 Unauthorized</strong>.
          </p>
        </div>

        {/* Logged-in user info */}
        <div className="card card-sm" style={{ marginBottom: 'var(--space-lg)' }}>
          <h4 style={{ marginBottom: 'var(--space-sm)' }}>👤 Decoded Token Payload</h4>
          <div className="token-box">
            {JSON.stringify(user, null, 2)}
          </div>
          <p style={{ fontSize: '0.8rem', marginTop: 'var(--space-sm)', color: 'var(--text-muted)' }}>
            This is the user object decoded from the JWT on the frontend (cached in localStorage).
          </p>
        </div>

        {/* API Response */}
        <div className="card card-sm" style={{ marginBottom: 'var(--space-xl)' }}>
          <h4 style={{ marginBottom: 'var(--space-sm)' }}>
            📦 Raw API Response{' '}
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 400 }}>
              from GET /protected
            </span>
          </h4>

          {error ? (
            <div className="alert alert-error">⚠️ {error}</div>
          ) : (
            <div className="token-box" style={{ color: '#86efac' }}>
              {JSON.stringify(rawData, null, 2)}
            </div>
          )}

          <p style={{ fontSize: '0.8rem', marginTop: 'var(--space-sm)', color: 'var(--text-muted)' }}>
            The server verified the JWT, decoded the user payload, and returned this data.
            If you removed the token or sent an invalid one, the server would reject the request.
          </p>
        </div>

        <div className="flex gap-md" style={{ flexWrap: 'wrap' }}>
          <Link to="/dashboard" className="btn btn-primary" id="back-to-dashboard-btn">
            ← Back to Dashboard
          </Link>
        </div>

      </div>
    </main>
  );
}
