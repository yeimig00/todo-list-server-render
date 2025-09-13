# Todo List Server - Sprint 1

This repository contains a simple Node.js + Express server implementing the Sprint 1 functionality for a Todo List application.

## Features (Sprint 1)
- Server implemented with Node.js and Express.
- Uses environment variables with `dotenv`.
- Provides HTTP routes for **users** and **tasks**:
  - `GET /api/users` - list users
  - `POST /api/users` - create user
  - `GET /api/tasks` - list tasks
  - `POST /api/tasks` - create task
- Clean code style (English identifiers, consistent casing, JSDoc comments).
- In-memory data models (easy to replace with a DB later).
- Ready for deployment to Render (use a GitHub repo or push this project).

## Deploy to Render
1. Create a new Web Service on Render.
2. Connect your GitHub repository or upload this code.
3. Set Environment:
   - `PORT` (optional, Render sets it automatically)
   - `NODE_ENV=production`
4. Start command: `npm start` (Render will use engines.node to pick Node version)

## Running locally
1. Copy `.env.example` to `.env` and adjust variables.
2. Install dependencies: `npm install`
3. Start server: `npm run dev` or `npm start`

## Notes
- This project uses in-memory storage for users and tasks (array). Replace `src/models/*.js` with database logic when needed.
- All source files are documented with JSDoc in English.
