/**
 * In-memory user model.
 * Replace with a database implementation when needed.
 */

const { v4: uuidv4 } = require('uuid');

const users = [];

/**
 * Get all users.
 * @returns {Array<Object>}
 */
function getAllUsers() {
  return users;
}

/**
 * Create a new user object and store it in memory.
 * @param {Object} userData
 * @param {string} userData.firstName
 * @param {string} userData.lastName
 * @param {string} userData.email
 * @param {string} userData.password
 * @param {number} [userData.age]
 * @returns {Object} created user
 */
function createUser(userData) {
  const newUser = {
    id: uuidv4(),
    firstName: String(userData.firstName).trim(),
    lastName: String(userData.lastName).trim(),
    email: String(userData.email).toLowerCase().trim(),
    password: String(userData.password), // Note: store hashed password in production!
    age: userData.age ? Number(userData.age) : null,
    createdAt: new Date().toISOString()
  };
  users.push(newUser);
  return newUser;
}

module.exports = { getAllUsers, createUser };
