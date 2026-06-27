# Architecture Notes

ProjectHub is organized as a monorepo with a Vite client and a FastAPI server.

The backend follows a lightweight clean architecture:

- `models` define SQLAlchemy persistence entities.
- `schemas` define request and response contracts.
- `services` own business logic, ownership checks, and activity recording.
- `api` exposes thin route handlers and dependency wiring.

The frontend follows feature-oriented composition:

- `services` contain Axios API clients.
- `context` owns auth and toast state.
- `routes` centralizes routing and route protection.
- `pages` compose workflows.
- `components` provide reusable UI primitives.

## Data Model

Primary entities include User, Workspace, Project, Board, Column, Task, Comment, Activity, and Notification. Tasks include title, description, priority, status, due date, creator, assignee, labels, and timestamps.

