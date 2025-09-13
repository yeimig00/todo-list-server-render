/**
 * Users routes
 * Exposes GET and POST for users.
 */

const express = require('express');
const router = express.Router();

const userController = require('../controllers/userController');

/**
 * GET /api/users
 * Returns a list of users.
 */
router.get('/', userController.listUsers);

/**
 * POST /api/users
 * Creates a new user.
 * Expected body: { firstName, lastName, email, password, age }
 */
router.post('/', userController.createUser);

module.exports = router;
