// pages/Home.jsx — Public landing page

import { Link } from 'react-router-dom';
import { isAuthenticated } from '../utils/auth';

const features = [
  {
    icon: '🔐',
    color: '#6366f1',
    title: 'JWT Authentication',
    desc: 'Register and log in with secure JSON Web Tokens. Tokens expire automatically and are stored safely for the session.',
  },
  {
    icon: '🛡️',
    color: '#8b5cf6',
    title: 'Protected Routes',
    desc: 'Certain pages and API endpoints are only accessible with a valid token. Unauthorized users are redirected to login.',
  },
  {
    icon: '⚡',
    color: '#06b6d4',
    title: 'GitHub Actions CI',
    desc: 'Every pull request triggers an automated pipeline: install, lint, build. Merge is only allowed when all checks pass.',
  },
  {
    icon: '🌿',
    color: '#10b981',
    title: 'Branching Flow',
    desc: 'Work on feature/* branches, open a pull request, and let CI verify your changes before merging into main.',
  },
  {
    icon: '🚀',
    color: '#f59e0b',
    title: 'React + Vite Frontend',
    desc: 'A fast, modern React SPA built with Vite. Hot module reloading in dev, optimized bundle for production.',
  },
  {
    icon: '🗄️',
    color: '#ef4444',
    title: 'Express Backend',
    desc: 'A clean Node.js + Express API with structured routes, middleware, and in-memory storage for zero-config demos.',
  },
];

export default function Home() {
  const loggedIn = isAuthenticated();

  return (
    <main className="page animate-fade-in-up">
      <div className="container">

        {/* Hero */}
        <div className="text-center" style={{ paddingTop: 'var(--space-2xl)', paddingBottom: 'var(--space-xl)' }}>
          <div className="section-tag" style={{ justifyContent: 'center' }}>
            🎓 CI/CD Demo Project
          </div>
          <h1 style={{ maxWidth: '720px', margin: '0 auto var(--space-lg)' }}>
            Edova Co Teacher{' '}
            <span className="text-gradient">Demo App</span>
          </h1>
          <p style={{ maxWidth: '560px', margin: '0 auto var(--space-xl)', fontSize: '1.1rem' }}>
            A full-stack practice project to learn{' '}
            <strong style={{ color: 'var(--text-primary)' }}>JWT authentication</strong>,{' '}
            <strong style={{ color: 'var(--text-primary)' }}>GitHub Actions CI/CD</strong>,
            and the <strong style={{ color: 'var(--text-primary)' }}>pull request workflow</strong>.
          </p>

          {/* CTA Buttons */}
          <div className="flex justify-center gap-md" style={{ flexWrap: 'wrap' }}>
            {loggedIn ? (
              <Link to="/dashboard" className="btn btn-primary btn-lg" id="go-to-dashboard-btn">
                Go to Dashboard →
              </Link>
            ) : (
              <>
                <Link to="/register" className="btn btn-primary btn-lg" id="home-register-btn">
                  Get Started — Register
                </Link>
                <Link to="/login" className="btn btn-ghost btn-lg" id="home-login-btn">
                  Already have an account? Login
                </Link>
              </>
            )}
          </div>
        </div>

        <hr className="divider" />

        {/* Features Grid */}
        <div>
          <div className="text-center mb-lg">
            <h2>What this demo shows</h2>
            <p style={{ marginTop: 'var(--space-sm)' }}>
              A realistic but simple project covering the entire CI/CD feedback loop.
            </p>
          </div>

          <div className="features-grid">
            {features.map((f) => (
              <div className="feature-card" key={f.title}>
                <div
                  className="feature-icon"
                  style={{ background: `${f.color}20`, border: `1px solid ${f.color}40` }}
                >
                  {f.icon}
                </div>
                <h4 style={{ marginBottom: 'var(--space-sm)' }}>{f.title}</h4>
                <p style={{ fontSize: '0.9rem' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Workflow Steps */}
        <div style={{ marginTop: 'var(--space-3xl)' }}>
          <div className="text-center mb-lg">
            <h2>The CI/CD Workflow</h2>
            <p style={{ marginTop: 'var(--space-sm)' }}>Step-by-step, from code to merged PR.</p>
          </div>

          <div className="card" style={{ maxWidth: '680px', margin: '0 auto' }}>
            {[
              { step: '1', label: 'First push', desc: 'Your laptop → Push base code directly to GitHub main' },
              { step: '2', label: 'Create feature branch', desc: 'git checkout -b feature/my-change' },
              { step: '3', label: 'Make changes & commit', desc: 'Write code, commit, and push to GitHub' },
              { step: '4', label: 'Open Pull Request', desc: 'Open a PR from feature/* → main on GitHub' },
              { step: '5', label: 'GitHub Actions runs', desc: 'Install → Lint → Build checks run automatically' },
              { step: '6', label: 'Merge (if checks pass)', desc: 'If all checks are green, merge into main' },
            ].map((item, i) => (
              <div key={item.step} style={{
                display: 'flex',
                gap: 'var(--space-md)',
                alignItems: 'flex-start',
                paddingBottom: i < 5 ? 'var(--space-md)' : 0,
                marginBottom: i < 5 ? 'var(--space-md)' : 0,
                borderBottom: i < 5 ? '1px solid var(--border-subtle)' : 'none',
              }}>
                <div style={{
                  minWidth: 32,
                  height: 32,
                  borderRadius: '50%',
                  background: 'var(--color-primary-light)',
                  color: 'var(--color-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: '0.85rem',
                  flexShrink: 0,
                }}>
                  {item.step}
                </div>
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.95rem' }}>{item.label}</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: 2 }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}
