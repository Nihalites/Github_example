// utils/auth.js — JWT token management helpers
//
// For a demo project, we store the token in localStorage.
// In production, consider httpOnly cookies for better security.

const TOKEN_KEY = 'edova_token';
const USER_KEY = 'edova_user';

/**
 * Save the JWT token to localStorage after a successful login.
 * @param {string} token
 */
export function saveToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

/**
 * Retrieve the stored JWT token.
 * @returns {string|null}
 */
export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

/**
 * Remove the JWT token (used on logout).
 */
export function removeToken() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

/**
 * Check if a token currently exists in localStorage.
 * @returns {boolean}
 */
export function isAuthenticated() {
  return !!getToken();
}

/**
 * Save the user object to localStorage alongside the token.
 * @param {object} user
 */
export function saveUser(user) {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

/**
 * Retrieve the cached user object from localStorage.
 * @returns {object|null}
 */
export function getUser() {
  const raw = localStorage.getItem(USER_KEY);
  try {
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

/**
 * Build an Authorization header object to pass with API requests.
 * Usage: fetch('/protected', { headers: authHeader() })
 * @returns {{ Authorization: string } | {}}
 */
export function authHeader() {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}
