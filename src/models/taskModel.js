/**
 * In-memory task model.
 * Replace with a database implementation when needed.
 */

const { v4: uuidv4 } = require('uuid');

const tasks = [];

/**
 * Get all tasks.
 * @returns {Array<Object>}
 */
function getAllTasks() {
  return tasks;
}

/**
 * Create a new task and store it in memory.
 * @param {Object} taskData
 * @param {string} taskData.title
 * @param {string} [taskData.description]
 * @param {string} taskData.userId
 * @param {string} [taskData.dueDate]
 * @returns {Object} created task
 */
function createTask(taskData) {
  const newTask = {
    id: uuidv4(),
    title: String(taskData.title).trim(),
    description: taskData.description ? String(taskData.description).trim() : '',
    userId: String(taskData.userId),
    dueDate: taskData.dueDate || null,
    completed: false,
    createdAt: new Date().toISOString()
  };
  tasks.push(newTask);
  return newTask;
}

module.exports = { getAllTasks, createTask };
