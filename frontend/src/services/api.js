// services/api.js — Centralized API call functions
//
// All communication with the Express backend goes through here.
// This keeps fetch() calls out of components and makes it easy
// to swap the base URL for different environments.

// ─── Helper ───────────────────────────────────────────────────────────────────

/**
 * Generic fetch wrapper.
 * Throws an error with the backend's error message if the response is not OK.
 */
async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  const data = await response.json();

  if (!response.ok) {
    // Use the backend's error message if available
    throw new Error(data.error || `Request failed with status ${response.status}`);
  }

  return data;
}

// ─── Auth API calls ───────────────────────────────────────────────────────────

/**
 * Register a new user.
 * @param {{ name: string, email: string, password: string }} credentials
 * @returns {Promise<{ message: string, user: object }>}
 */
export async function registerUser({ name, email, password }) {
  return request('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password }),
  });
}

/**
 * Log in an existing user.
 * @param {{ email: string, password: string }} credentials
 * @returns {Promise<{ message: string, token: string, user: object }>}
 */
export async function loginUser({ email, password }) {
  return request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

/**
 * Fetch the current user's profile from /auth/me.
 * Requires a valid JWT in the Authorization header.
 * @param {string} token
 */
export async function fetchMe(token) {
  return request('/auth/me', {
    headers: { Authorization: `Bearer ${token}` },
  });
}

/**
 * Fetch the protected dashboard data from /protected.
 * Requires a valid JWT in the Authorization header.
 * @param {string} token
 */
export async function fetchProtectedData(token) {
  return request('/protected', {
    headers: { Authorization: `Bearer ${token}` },
  });
}
