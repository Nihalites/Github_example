// pages/Login.jsx — Login form page

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../services/api';
import { saveToken, saveUser } from '../utils/auth';

export default function Login() {
  const navigate = useNavigate();

  // Form field state
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');

  // UI state
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Call POST /auth/login
      const data = await loginUser({ email, password });

      // Store token and user info in localStorage
      saveToken(data.token);
      saveUser(data.user);

      // Redirect to the dashboard
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page-center">
      <div className="card card-auth animate-fade-in-up">

        {/* Header */}
        <div className="text-center mb-lg">
          <div style={{ fontSize: '2.5rem', marginBottom: 'var(--space-sm)' }}>🔑</div>
          <h2>Welcome back</h2>
          <p style={{ marginTop: 'var(--space-xs)', fontSize: '0.9rem' }}>
            Log in to access your dashboard
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="alert alert-error" role="alert" aria-live="assertive">
            ⚠️ {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate>

          <div className="form-group">
            <label htmlFor="login-email" className="form-label">Email Address</label>
            <input
              id="login-email"
              type="email"
              className="form-input"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              autoFocus
            />
          </div>

          <div className="form-group">
            <label htmlFor="login-password" className="form-label">Password</label>
            <input
              id="login-password"
              type="password"
              className="form-input"
              placeholder="Your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
          </div>

          <button
            id="login-submit-btn"
            type="submit"
            className="btn btn-primary btn-lg btn-block"
            disabled={loading}
            style={{ marginTop: 'var(--space-md)' }}
          >
            {loading ? (
              <>
                <span className="spinner" aria-hidden="true" />
                Logging in…
              </>
            ) : (
              'Log In →'
            )}
          </button>
        </form>

        {/* Footer */}
        <hr className="divider" />
        <p className="text-center" style={{ fontSize: '0.88rem' }}>
          Don&apos;t have an account?{' '}
          <Link to="/register" id="login-to-register-link">Create one free</Link>
        </p>

      </div>
    </div>
  );
}
