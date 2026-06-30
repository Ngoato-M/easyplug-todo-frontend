# EasyPlug Todo Frontend ("Daybook")

A React + MUI frontend for the EasyPlug Todo List assessment, styled as a
clean daily task journal: amber accents for open tasks, forest green for
completed ones, set in a warm "paper on ink" palette.

## Setup

```bash
cd frontend
npm install
cp .env.example .env
```

By default `.env` points at `http://localhost:5000/api` (the backend in
this repo). Update `REACT_APP_API_URL` if your backend runs elsewhere.

Run it:

```bash
npm start
```

Opens at `http://localhost:3000`.

> The backend must be running first (see the backend README) so the
> frontend has an API to talk to.

## Features

- Add, edit, complete/uncomplete, and delete tasks
- Search by title and filter by All / Open / Done
- Loading, error, and empty states
- Optimistic UI for toggling and deleting (instant feedback, with
  automatic rollback + toast if the request fails)
- Responsive layout — usable from a phone screen up to desktop
- Component structure: `TodoList`, `TodoItem`, `TodoForm`, plus an
  `api/todoApi.js` axios client and a shared MUI theme

## Folder structure

```
src/
  api/todoApi.js        axios calls to the backend
  components/
    TodoForm.jsx         create/edit dialog with controlled inputs
    TodoItem.jsx          single task row
    TodoList.jsx          list + filters + empty/loading/error states
  theme/theme.js          MUI theme tokens (Daybook palette/type)
  App.jsx                 top-level state + layout
```

## Assumptions

- Single shared list, no per-user accounts.
- `REACT_APP_API_URL` must include the `/api` prefix to match the
  backend's route mounting (`app.use("/api/todos", ...)`).
