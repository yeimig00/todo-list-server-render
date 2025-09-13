/**
 * Tasks routes
 * Exposes GET and POST for tasks.
 */

const express = require('express');
const router = express.Router();

const taskController = require('../controllers/taskController');

/**
 * GET /api/tasks
 * Returns a list of tasks.
 */
router.get('/', taskController.listTasks);

/**
 * POST /api/tasks
 * Creates a new task.
 * Expected body: { title, description, userId, dueDate }
 */
router.post('/', taskController.createTask);

module.exports = router;
