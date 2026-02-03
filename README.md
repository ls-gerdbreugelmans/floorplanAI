# Vibe Coding Template App

Reference template for Vibe Coding apps deployed via Coolify. See `AGENTS.md` for the deployment philosophy and Compose requirements this repo follows.

> [!NOTE]
> More platform guidance: https://docs.vibe.lightspeed.app/docs/vibe-coding/prerequisites

## Deployment

This application is configured for Docker Compose deployment.  
Create a .env file based on .env.example.  
Run docker compose up -d.

## Local development

```bash
docker compose -f docker-compose.yaml -f docker-compose.dev.yaml up -d
```

## Stack

- TypeScript/Node app (Express) listening on port 8000.
- Postgres database with a named volume.
- Prisma ORM with a `Message` model and REST endpoints.

## API endpoints

- `GET /` – returns service info and the five most recent messages.
- `POST /messages` – create a message. Body: `{ "content": "text" }`.
- `GET /health` – basic health check.

## Environment variables

- `DATABASE_URL` – Postgres connection string (app + Prisma).
- `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB` – used by the `db` service.
- `NODE_ENV` – defaults to `production` in Docker.

## Database & Prisma

- Generate the Prisma client after installing dependencies:

```bash
npm run prisma:generate
```

- Apply migrations locally (requires the dev overlay for the Postgres port binding):

```bash
docker compose -f docker-compose.yaml -f docker-compose.dev.yaml up -d db
DATABASE_URL=postgresql://user:password@localhost:5432/dbname npm run prisma:migrate:dev
docker compose -f docker-compose.yaml -f docker-compose.dev.yaml down
```

- When the stack is running, sync production-style databases:

```bash
docker compose up -d
docker compose exec app npm run prisma:migrate
```

## Notes from `AGENTS.md`

- Production Compose: no host port bindings; all stateful services use named volumes; `restart: always`; no healthchecks.
- Dev overlay: host port bindings and source mounts live only in `docker-compose.dev.yaml`.
- All config flows through env vars; provide a `.env` derived from `.env.example` before running Compose.
