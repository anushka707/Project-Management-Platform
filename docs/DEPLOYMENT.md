# Deployment

## Frontend on Vercel

1. Import the repository.
2. Set the root directory to `client`.
3. Configure `VITE_API_URL` with the deployed backend URL.
4. Use `npm run build` as the build command and `dist` as the output directory.

## Backend on Render or Railway

1. Deploy the `server` directory.
2. Install dependencies from `requirements.txt`.
3. Use `uvicorn app.main:app --host 0.0.0.0 --port $PORT`.
4. Set `DATABASE_URL`, `JWT_SECRET_KEY`, `JWT_ALGORITHM`, `ACCESS_TOKEN_EXPIRE_MINUTES`, and `CORS_ORIGINS`.

## Database on Neon

Create a PostgreSQL database in Neon and copy the pooled connection string into `DATABASE_URL`.

