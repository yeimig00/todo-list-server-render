/**
 * User controller
 * Handles user-related requests.
 */

const userModel = require('../models/userModel');

/**
 * List users handler.
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
function listUsers(req, res) {
  const users = userModel.getAllUsers();
  res.json({ data: users });
}

/**
 * Create user handler.
 * Basic validation is applied.
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
function createUser(req, res) {
  const { firstName, lastName, email, password, age } = req.body;

  if (!firstName || !lastName || !email || !password) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const created = userModel.createUser({ firstName, lastName, email, password, age });
  res.status(201).json({ data: created });
}

module.exports = { listUsers, createUser };
