# Development guide

## Prerequisites

| Tool           | Version               |
| -------------- | --------------------- |
| Node.js        | 22 LTS (>= 20.9)      |
| npm            | 10+                   |
| Python         | 3.12                  |
| uv             | 0.11.x                |
| Docker + Compose v2 | recent           |

## Option A: everything in Docker

```bash
cp .env.example .env
docker compose up --build        # db → migrate (alembic upgrade head) → backend → frontend
docker compose logs -f backend
docker compose down              # add -v to also delete the database volume
```

Backend (`backend/app`) and frontend sources are bind-mounted with hot reload.

## Option B: run apps locally, database in Docker

```bash
docker compose up -d db
```

Backend:

```bash
cd backend
cp .env.example .env
uv sync
uv run alembic upgrade head
uv run uvicorn app.main:app --reload --port 8000
```

Frontend:

```bash
cd frontend
cp .env.example .env.local
npm ci
npm run dev
```

## Quality checks

Backend (`cd backend`):

| Command                          | Purpose                          |
| -------------------------------- | -------------------------------- |
| `uv run ruff format .`           | Format                           |
| `uv run ruff check .`            | Lint (incl. security rules `S`)  |
| `uv run mypy app tests`          | Strict type checking             |
| `uv run pytest`                  | Tests (DB tests skip if no DB)   |
| `REQUIRE_DB=1 uv run pytest`     | Tests; missing DB is a failure (CI) |

Frontend (`cd frontend`):

| Command                 | Purpose                                           |
| ----------------------- | ------------------------------------------------- |
| `npm run lint`          | ESLint (Next.js core-web-vitals + TypeScript)     |
| `npm run typecheck`     | `tsc --noEmit`                                    |
| `npm run format:check`  | Prettier (with Tailwind class sorting)            |
| `npm run build`         | Production build                                  |
| `npm run test:e2e`      | Playwright; starts `next start` on a built app, so run `npm run build` first |

First-time Playwright setup on a new machine: `npx playwright install --with-deps chromium`.

## Database migrations

```bash
cd backend
uv run alembic revision --autogenerate -m "add appointments"   # after adding models
uv run alembic upgrade head
uv run alembic downgrade -1
```

New models must be imported in `app/db/models.py` so autogenerate can see them. Always review generated
migrations before committing.

## Adding a backend module

1. Create `app/modules/<name>/` with `models.py`, `schemas.py`, `repository.py`, `service.py`, `router.py`.
2. Register models in `app/db/models.py` and the router in `app/api/router.py`.
3. Generate and review a migration, then add tests under `tests/`.

## Conventions

- **Python:** typed everywhere (mypy strict), async I/O, raise `AppError` subclasses for expected failures.
- **TypeScript:** strict mode; `@/*` imports; Server Components by default and `"use client"` only where needed.
- **Styling:** semantic theme tokens only (`bg-primary`, not `bg-pink-200`) so every theme keeps working.
- **Content:** demo or sample content must be labelled as such. Never add real customer data, photos or reviews.
- **Secrets:** never commit `.env` files or credentials. Use `.env.example` to document new variables.
- **Commits:** Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`, `test:`).

## Troubleshooting

- **`/health/ready` returns 503:** the database is unreachable. Check `docker compose ps db` and `DATABASE_URL`.
- **Port already in use:** set `FRONTEND_PORT`, `BACKEND_PORT` or `POSTGRES_PORT` in `.env`.
- **`DATABASE_URL must use the 'postgresql+psycopg://' scheme`:** the app uses the psycopg 3 driver.
