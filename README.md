# Project Management Platform

A production-style full-stack portfolio project inspired by Jira, Linear, and Trello. ProjectHub combines authenticated workspaces, project planning, Kanban task execution, activity tracking, dark mode, and a polished SaaS dashboard in a professional monorepo.

## Architecture

```text
client/  React 19, Vite, Tailwind CSS, React Router, React Query, React Hook Form
server/  FastAPI, SQLAlchemy, PostgreSQL-ready persistence, JWT authentication, Alembic
docs/    Project notes and deployment guidance
```

The frontend communicates with the FastAPI backend through typed Axios service modules. The backend keeps routing, schemas, models, and service-layer business logic separated.

## Features

- Signup, login, logout, JWT-protected routes, password hashing, profile update
- Workspace creation during onboarding
- Project CRUD with color/key metadata
- Task CRUD with priority, status, due date, labels, assignment-ready fields
- Drag-and-drop Kanban status updates
- Dashboard metrics, quick actions, progress chart, recent activity
- Responsive sidebar/top navigation, breadcrumbs, loading skeletons, modals, toasts
- Dark mode with persisted preference
- Docker Compose stack for client, API, and PostgreSQL

## Folder Structure

```text
Project-Management-Platform/
├── client/
│   ├── src/components
│   ├── src/context
│   ├── src/hooks
│   ├── src/layouts
│   ├── src/pages
│   ├── src/routes
│   ├── src/services
│   ├── src/types
│   └── src/utils
├── server/
│   ├── app/api
│   ├── app/core
│   ├── app/db
│   ├── app/models
│   ├── app/schemas
│   ├── app/services
│   └── alembic
├── docs/
├── screenshots/
└── docker-compose.yml
```

## Installation

Copy environment defaults:

```bash
cp .env.example .env
```

Run the full stack:

```bash
docker compose up --build
```

Or run locally:

```bash
cd server
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

```bash
cd client
npm install
npm run dev
```

## Environment Variables

- `DATABASE_URL`: SQLAlchemy database URL. Defaults to SQLite for local backend-only development.
- `JWT_SECRET_KEY`: Secret used to sign access tokens.
- `JWT_ALGORITHM`: JWT signing algorithm.
- `ACCESS_TOKEN_EXPIRE_MINUTES`: Access token lifetime.
- `CORS_ORIGINS`: Comma-separated frontend origins.
- `VITE_API_URL`: API base URL consumed by the Vite client.

## API Documentation

FastAPI exposes OpenAPI docs at `http://localhost:8000/docs`.

Core endpoints:

- `POST /signup`
- `POST /login`
- `POST /logout`
- `GET /profile`
- `PUT /profile`
- `GET /workspaces`
- `POST /workspaces`
- `PUT /workspaces/{id}`
- `DELETE /workspaces/{id}`
- `GET /projects`
- `POST /projects`
- `PUT /projects/{id}`
- `DELETE /projects/{id}`
- `GET /tasks`
- `POST /tasks`
- `PUT /tasks/{id}`
- `DELETE /tasks/{id}`
- `GET /boards`
- `POST /boards`
- `GET /activity`
- `GET /dashboard`

## Screenshots

Place exported screenshots in `screenshots/` for portfolio presentation.

## Deployment

- Frontend: deploy `client/` to Vercel with `VITE_API_URL` set to the backend URL.
- Backend: deploy `server/` to Render or Railway.
- Database: use Neon PostgreSQL and set `DATABASE_URL` to the Neon connection string.

## Future Improvements

- Workspace membership and role-based permissions
- Task comments UI and notification read states
- Alembic generated migration history
- End-to-end tests with Playwright
- Real-time board updates with WebSockets

## License

MIT

