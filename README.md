# Baby Studio

> **Little Moments, Forever Memories.**

A reusable, production-grade website platform for baby, newborn, maternity and family photography studios:
a themeable public website with an interactive 3D experience, online appointment booking, an admin
dashboard and a FastAPI + PostgreSQL backend.

> **Status: Phase 1 (foundation).** The project skeleton, tooling, health checks, Docker setup, CI
> and theme architecture are in place. Feature modules (booking, gallery, admin...) start in Phase 2.
> Any sample text shown on the site is **demo content**, not real customer data or reviews.

## Repository layout

```
baby-studio-template/
├── frontend/              Next.js 16 (App Router) + TypeScript + Tailwind CSS 4 + shadcn/ui
├── backend/               FastAPI + SQLAlchemy 2 (async) + Alembic, managed with uv
├── docker-compose.yml     Local stack: PostgreSQL, migrations, API, web
├── .github/               CI workflow and Dependabot
├── ARCHITECTURE.md        System design and key decisions
├── DEVELOPMENT.md         Setup, commands, conventions
├── API_DOCUMENTATION.md   API conventions and endpoint reference
└── DATABASE_SCHEMA.md     Schema, migrations and planned data model
```

## Quick start (Docker)

```bash
cp .env.example .env
docker compose up --build
```

| Service            | URL                                |
| ------------------ | ---------------------------------- |
| Website            | http://localhost:3000              |
| Website health     | http://localhost:3000/api/health   |
| API liveness       | http://localhost:8000/health/live  |
| API readiness (DB) | http://localhost:8000/health/ready |
| Swagger UI         | http://localhost:8000/docs         |
| ReDoc              | http://localhost:8000/redoc        |

For running without Docker, tests and linting, see [DEVELOPMENT.md](DEVELOPMENT.md).

## Themes

Four themes share the same components and pages; only design tokens change:
**Luxury Pastel** (default), **Cute & Colorful**, **Elegant Beige** and **Modern Premium**.
See [ARCHITECTURE.md](ARCHITECTURE.md#theme-architecture).

## Deployment targets

| Part     | Target                                   |
| -------- | ---------------------------------------- |
| Frontend | Vercel                                   |
| Backend  | Google Cloud Run (`backend/Dockerfile`)  |
| Database | Managed PostgreSQL (e.g. Cloud SQL 16)   |
| Images   | Cloudinary or Google Cloud Storage (TBD) |

## Security & privacy

This platform handles photographs of children. Secrets come only from environment variables, `.env` files
and customer media are git-ignored, and customer albums will be private by default with explicit parental
consent required before any photograph is published. See [ARCHITECTURE.md](ARCHITECTURE.md#security-and-privacy).
