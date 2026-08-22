# Todo App

Full-stack todo application built with React + Vite on the frontend and Express + PostgreSQL on the backend.

This repository is intended to serve as a first personal project for Boot.dev. The frontend is still temporary, but the current goal is to keep the project clear, runnable, and presentable.

## Stack

- Frontend: React, Vite
- Backend: Express
- Database: PostgreSQL

## Structure

```text
todo_app/
|- frontend-app/
|  |- src/
|  |- package.json
|- app-express/
|  |- controllers/
|  |- database/
|  |- models/
|  |- routes/
|  |- package.json
|- .gitignore
|- README.md
```

## Requirements

- Node.js 18+
- npm
- PostgreSQL

## Environment Variables

Create this file:

`app-express/.env`

Use [app-express/.env.example](/Users/nachorobles/Desktop/node_js/todo_app/app-express/.env.example) as a template.

You can also create:

`frontend-app/.env`

Use [frontend-app/.env.example](/Users/nachorobles/Desktop/node_js/todo_app/frontend-app/.env.example) as a template.

## Database

Create a `todos` table with a structure compatible with the backend:

```sql
CREATE TABLE todos (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  done BOOLEAN NOT NULL DEFAULT FALSE
);
```

## Installation

Install dependencies in both packages:

```bash
cd /Users/nachorobles/Desktop/node_js/todo_app/app-express
npm install
```

```bash
cd /Users/nachorobles/Desktop/node_js/todo_app/frontend-app
npm install
```

## Running the Project

Backend:

```bash
cd /Users/nachorobles/Desktop/node_js/todo_app/app-express
npm run dev
```

Frontend:

```bash
cd /Users/nachorobles/Desktop/node_js/todo_app/frontend-app
npm run dev
```

Default local URLs:

- Backend: `http://localhost:5000`
- Frontend: `http://localhost:5173`

## API

- `GET /todos`: list all todos
- `GET /todos/:id`: get a todo by id
- `POST /todos`: create a todo
- `PUT /todos/:id`: toggle the `done` status
- `DELETE /todos/:id`: delete a todo

Example request body for `POST /todos`:

```json
{
  "title": "Finish README"
}
```

## Current Status

- The frontend works, but it will be redesigned later.
- The repository already ignores `node_modules` and `.env` files.
- The project still needs tests, more consistent error handling, and a deployment strategy.

## Recommended Next Steps for Boot.dev

- Add screenshots or a short GIF showing the main flow.
- Add basic backend tests.
- Create a more convenient start script for running frontend and backend together.
- Add clearer validations and error messages.
- Deploy a first version and link it in this README.
