/**
 * Task controller
 * Handles task-related requests.
 */

const taskModel = require('../models/taskModel');

/**
 * List tasks handler.
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
function listTasks(req, res) {
  const tasks = taskModel.getAllTasks();
  res.json({ data: tasks });
}

/**
 * Create task handler.
 * Basic validation is applied.
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
function createTask(req, res) {
  const { title, description, userId, dueDate } = req.body;

  if (!title || !userId) {
    return res.status(400).json({ error: 'Missing required fields: title or userId' });
  }

  const created = taskModel.createTask({ title, description, userId, dueDate });
  res.status(201).json({ data: created });
}

module.exports = { listTasks, createTask };
