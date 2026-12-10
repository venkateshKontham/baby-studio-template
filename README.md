# Baby Studio

> **Little Moments, Forever Memories.**

A reusable, production-grade website platform for baby, newborn, maternity and family photography studios:
a themeable public website with an interactive 3D experience, online appointment booking, an admin
dashboard and a FastAPI + PostgreSQL backend.

> **Status: Phase 2 (frontend).** The complete public website is built: 17 pages, four switchable themes,
> gallery with lightbox, packages, a 7-step booking flow and contact form. Booking and contact run in an
> explicit **demo mode** (validated in the browser, never sent or stored) until the API is connected in a
> later phase. Photographs, prices, reviews and articles are **demo content**, labelled as such on the site.

## Repository layout

```
baby-studio-template/
├── frontend/              Next.js 16 (App Router) + TypeScript + Tailwind CSS 4 + shadcn/ui
├── backend/               FastAPI + SQLAlchemy 2 (async) + Alembic, managed with uv
├── docker-compose.yml     Local stack: PostgreSQL, migrations, API, web
├── .github/               CI workflow and Dependabot
├── ARCHITECTURE.md        System design and key decisions
├── DEVELOPMENT.md         Setup, commands, conventions
├── FRONTEND_GUIDE.md      Pages, components, content, WhatsApp and contact configuration
├── THEME_SYSTEM.md        How the four themes work and how to add one
├── FRONTEND_TESTING.md    Unit, end-to-end, accessibility and responsive tests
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

Frontend only (no Docker, no backend needed for Phase 2):

```bash
cd frontend
cp .env.example .env.local
npm ci
npm run dev        # http://localhost:3000
```

## Website pages

`/` · `/about` · `/gallery` · `/photography/newborn` · `/photography/milestone` · `/photography/cake-smash` ·
`/photography/maternity` · `/photography/family` · `/packages` · `/booking` · `/testimonials` · `/blog` ·
`/blog/[slug]` · `/contact` · `/faq` · `/privacy-policy` · `/terms`, plus `sitemap.xml` and `robots.txt`.
See [FRONTEND_GUIDE.md](FRONTEND_GUIDE.md).

## Studio details are configuration, not code

Contact details, WhatsApp number, map and social links come only from `NEXT_PUBLIC_*` variables
(see `frontend/.env.example`). Nothing is invented: while a value is empty the site shows a setup notice
instead, and the floating WhatsApp button stays hidden.

## Themes

Four themes share the same components and pages; only design tokens change:
**Luxury Pastel** (default), **Cute & Colorful**, **Elegant Beige** and **Modern Premium**.
Visitors switch with the palette button in the header; the choice is remembered. The default is set with
`NEXT_PUBLIC_DEFAULT_THEME`. See [THEME_SYSTEM.md](THEME_SYSTEM.md).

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
