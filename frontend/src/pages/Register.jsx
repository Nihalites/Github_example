// pages/Register.jsx — Registration form page

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../services/api';

export default function Register() {
  const navigate = useNavigate();

  // Form field state
  const [name, setName]         = useState('');
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm]   = useState('');

  // UI state
  const [error, setError]     = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Client-side validation
    if (!name.trim()) {
      return setError('Please enter your full name.');
    }
    if (password.length < 6) {
      return setError('Password must be at least 6 characters long.');
    }
    if (password !== confirm) {
      return setError('Passwords do not match.');
    }

    setLoading(true);

    try {
      // Call POST /auth/register
      const data = await registerUser({ name: name.trim(), email, password });

      setSuccess(`${data.message} Redirecting to login…`);

      // After a short delay, go to the login page
      setTimeout(() => navigate('/login'), 1800);
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page-center">
      <div className="card card-auth animate-fade-in-up">

        {/* Header */}
        <div className="text-center mb-lg">
          <div style={{ fontSize: '2.5rem', marginBottom: 'var(--space-sm)' }}>✨</div>
          <h2>Create an account</h2>
          <p style={{ marginTop: 'var(--space-xs)', fontSize: '0.9rem' }}>
            Join the Edova Co Teacher demo
          </p>
        </div>

        {/* Error / Success Alerts */}
        {error && (
          <div className="alert alert-error" role="alert" aria-live="assertive">
            ⚠️ {error}
          </div>
        )}
        {success && (
          <div className="alert alert-success" role="status" aria-live="polite">
            ✅ {success}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate>

          <div className="form-group">
            <label htmlFor="register-name" className="form-label">Full Name</label>
            <input
              id="register-name"
              type="text"
              className="form-input"
              placeholder="Jane Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              autoComplete="name"
              autoFocus
            />
          </div>

          <div className="form-group">
            <label htmlFor="register-email" className="form-label">Email Address</label>
            <input
              id="register-email"
              type="email"
              className="form-input"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="register-password" className="form-label">Password</label>
            <input
              id="register-password"
              type="password"
              className="form-input"
              placeholder="Min. 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="new-password"
            />
          </div>

          <div className="form-group">
            <label htmlFor="register-confirm" className="form-label">Confirm Password</label>
            <input
              id="register-confirm"
              type="password"
              className={`form-input${confirm && confirm !== password ? ' error' : ''}`}
              placeholder="Repeat your password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              required
              autoComplete="new-password"
            />
            {confirm && confirm !== password && (
              <span style={{ fontSize: '0.8rem', color: 'var(--color-error)', marginTop: 4 }}>
                Passwords don&apos;t match
              </span>
            )}
          </div>

          <button
            id="register-submit-btn"
            type="submit"
            className="btn btn-primary btn-lg btn-block"
            disabled={loading}
            style={{ marginTop: 'var(--space-md)' }}
          >
            {loading ? (
              <>
                <span className="spinner" aria-hidden="true" />
                Creating account…
              </>
            ) : (
              'Create Account →'
            )}
          </button>
        </form>

        {/* Footer */}
        <hr className="divider" />
        <p className="text-center" style={{ fontSize: '0.88rem' }}>
          Already registered?{' '}
          <Link to="/login" id="register-to-login-link">Log in here</Link>
        </p>

      </div>
    </div>
  );
}
