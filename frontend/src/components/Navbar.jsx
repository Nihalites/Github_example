// components/Navbar.jsx — Top navigation bar
//
// Shows different links depending on whether the user is logged in:
//   Logged out: Home, Login, Register
//   Logged in:  Home, Dashboard, Protected Data, Logout

import { NavLink, useNavigate } from 'react-router-dom';
import { isAuthenticated, removeToken, getUser } from '../utils/auth';

export default function Navbar() {
  const navigate = useNavigate();
  const loggedIn = isAuthenticated();
  const user = getUser();

  function handleLogout() {
    removeToken();        // Clear token + user from localStorage
    navigate('/login');   // Redirect to login page
  }

  return (
    <nav className="navbar" role="navigation" aria-label="Main navigation">
      <div className="navbar-inner">

        {/* Brand */}
        <NavLink to="/" className="navbar-brand">
          <div className="navbar-brand-icon" aria-hidden="true">🎓</div>
          <span>Edova <span style={{ color: 'var(--color-primary)' }}>Demo</span></span>
        </NavLink>

        {/* Navigation Links */}
        <ul className="navbar-links" role="list">
          <li>
            <NavLink
              to="/"
              end
              className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`}
            >
              Home
            </NavLink>
          </li>

          {loggedIn ? (
            <>
              <li>
                <NavLink
                  to="/dashboard"
                  className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`}
                >
                  Dashboard
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/protected"
                  className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`}
                >
                  Protected Data
                </NavLink>
              </li>
              <li style={{ marginLeft: 'var(--space-sm)' }}>
                <span style={{
                  fontSize: '0.82rem',
                  color: 'var(--text-muted)',
                  marginRight: '8px',
                }}>
                  👋 {user?.name?.split(' ')[0]}
                </span>
                <button
                  id="logout-btn"
                  className="btn btn-danger btn-sm"
                  onClick={handleLogout}
                  aria-label="Log out"
                >
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <NavLink
                  to="/login"
                  className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`}
                >
                  Login
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/register"
                  className="btn btn-primary btn-sm"
                  style={{ marginLeft: 'var(--space-xs)' }}
                >
                  Register
                </NavLink>
              </li>
            </>
          )}
        </ul>

      </div>
    </nav>
  );
}
