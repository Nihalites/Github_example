// models/user.js - In-memory user store
//
// For a demo project, we skip a real database and store users in a plain array.
// In a production app, this would be replaced by MongoDB, PostgreSQL, etc.

const users = []; // In-memory user list — resets every time the server restarts
let nextId = 1;   // Simple auto-incrementing ID

/**
 * Find a user by their email address.
 * @param {string} email
 * @returns {object|undefined}
 */
function findByEmail(email) {
  return users.find((user) => user.email === email);
}

/**
 * Find a user by their ID.
 * @param {number} id
 * @returns {object|undefined}
 */
function findById(id) {
  return users.find((user) => user.id === id);
}

/**
 * Create a new user and add them to the in-memory store.
 * @param {string} name
 * @param {string} email
 * @param {string} hashedPassword - already bcrypt-hashed password
 * @returns {object} the newly created user (without the password)
 */
function createUser(name, email, hashedPassword) {
  const newUser = {
    id: nextId++,
    name,
    email,
    password: hashedPassword,
    createdAt: new Date().toISOString(),
  };
  users.push(newUser);

  // Return a safe user object — never expose the hashed password
  return {
    id: newUser.id,
    name: newUser.name,
    email: newUser.email,
    createdAt: newUser.createdAt,
  };
}

module.exports = { findByEmail, findById, createUser };
