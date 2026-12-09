# Architecture

## Overview

```
 Browser ──► Next.js (Vercel)  ──HTTPS/JSON──►  FastAPI (Cloud Run)  ──►  PostgreSQL (managed)
              │  public site, 3D scene,             │  /api/v1/* modules         │
              │  admin UI                           │  /health/*                 │
              └─ static/prerendered where possible  └─► image storage (Cloudinary / GCS, Phase 2+)
                                                    └─► email + WhatsApp links (Phase 2+)
```

- **Frontend and backend are separate deployables.** The frontend never talks to the database directly;
  all business rules (availability, double-booking prevention, authorization) live in the API.
- **Stateless API** on Cloud Run: configuration via environment, logs to stdout as JSON, horizontal scaling.

## Frontend (`frontend/`)

| Concern     | Choice                                                                    |
| ----------- | ------------------------------------------------------------------------- |
| Framework   | Next.js 16.5 App Router, React 19.3, Cache Components + Partial Prefetching (Next 16 defaults) |
| Styling     | Tailwind CSS 4 with CSS-variable design tokens; shadcn/ui primitives (`src/components/ui`) |
| Motion / 3D | Framer Motion, GSAP, Three.js + React Three Fiber + Drei (installed; used from Phase 2+) |
| Testing     | Playwright (desktop Chrome + Pixel 7 emulation)                           |

```
src/
├── app/                 routes; app/api/health is the frontend liveness probe
├── components/ui/       shadcn/ui primitives (copied source, owned by us)
├── components/theme/    theme switcher
├── config/site.ts       brand constants (name, tagline)
├── lib/                 env access, utilities
└── themes/              theme registry, init script, useTheme hook, CSS tokens
```

### Theme architecture

- **Single registry:** `src/themes/themes.ts` lists theme ids, labels and metadata. `src/themes/themes.css`
  defines the same set of semantic CSS variables (`--primary`, `--background`, `--radius`, `--font-display`, ...)
  for each `[data-theme="..."]`.
- **Components are theme-agnostic:** they use semantic utilities (`bg-primary`, `font-display`,
  `rounded-[var(--radius)]`). No page is duplicated per theme, and functionality never depends on the theme.
- **Source of truth:** the `data-theme` attribute on `<html>`. An inline script in `<head>` applies the stored
  preference **before first paint** (no flash), validating it against the whitelist. `useTheme()` subscribes to
  that attribute with `useSyncExternalStore`, so there is no duplicated React state and no hydration mismatch.
- **Persistence:** `localStorage` (`baby-studio-theme`). The root layout never re-renders `<html>`, so the theme
  survives client-side navigation. Reading a cookie on the server was rejected deliberately: it would make every
  route dynamic and lose static prerendering.
- **Planned (Phase 2+):** the admin "Theme configuration" will set the site-wide *default* theme via the API;
  visitor preference still overrides it.

### 3D experience (planned, Phase 2+)

React Three Fiber scene loaded with `next/dynamic` (`ssr: false`) behind `Suspense`, so it never blocks the page.
It will not load when `prefers-reduced-motion` is set, on devices without WebGL, or on low-power devices; a
lightweight 2D fallback is shown instead. Assets will be compressed glTF (Draco/Meshopt) or procedural geometry.

## Backend (`backend/`)

Clean, modular layout. Each feature is a self-contained module:

```
app/
├── main.py              create_app() factory: middleware, error handlers, routers
├── core/                config (pydantic-settings), logging, errors, middleware
├── db/                  async engine/session, declarative Base, model registry
├── api/router.py        /api/v1 aggregation point
└── modules/<feature>/
    ├── models.py        SQLAlchemy ORM models
    ├── schemas.py       Pydantic request/response models
    ├── repository.py    data access only (queries)
    ├── service.py       business rules, transactions
    └── router.py        HTTP layer: validation, auth dependencies, status codes
```

Dependency direction: `router → service → repository → models`. Routers hold no business logic, and services
take an `AsyncSession` so they can be tested with a real database.

Planned modules: auth, users/roles, customers, appointments, availability, categories, gallery, packages,
testimonials, blog, enquiries, notifications, analytics.

### Cross-cutting concerns (implemented)

| Concern        | Implementation                                                                                       |
| -------------- | ---------------------------------------------------------------------------------------------------- |
| Configuration  | `core/config.py`. Typed and validated; production refuses to start with a default/short `SECRET_KEY` or wildcard CORS |
| Errors         | `core/errors.py`. One JSON error envelope for domain, HTTP, validation and unhandled errors; internals never leak |
| Logging        | `core/logging.py`. JSON lines with `severity` (Cloud Logging compatible) or readable text locally |
| Request IDs    | `core/middleware.py`. Accepts a safe `X-Request-ID` or generates one, echoes it, adds it to logs and errors |
| Health         | `/health/live` (process) and `/health/ready` (database `SELECT 1` with timeout, 503 when down) |
| CORS           | Explicit origin allow-list from configuration                                                        |
| API docs       | Swagger `/docs`, ReDoc `/redoc`; switch off with `DOCS_ENABLED=false`                                 |

### Database access

SQLAlchemy 2 async with the **psycopg 3** driver, one driver for both the app (async) and Alembic. The pool uses
`pool_pre_ping`. Constraint naming conventions keep migrations deterministic.

### Double-booking prevention (design for Phase 2)

Enforced in the database, not only in application code: a unique partial index over the booked slot for active
statuses (`pending`, `confirmed`), so two concurrent transactions cannot both succeed. The service catches the
integrity error and returns `409 Conflict`. Idempotency keys on booking creation prevent duplicate submissions.

## Security and privacy

- Secrets only via environment variables or Secret Manager. `.env*`, keys and customer media folders are git-ignored.
- Planned: Argon2 password hashing; httpOnly, Secure, SameSite session cookies with CSRF tokens for the admin;
  role-based authorization dependencies; rate limiting on auth, booking and enquiry endpoints; upload validation
  (MIME sniffing, size limits, re-encoding, EXIF/GPS stripping); private customer albums served only through
  signed URLs; a recorded parental-consent flag required before any image is published.
- HTTP security headers on the frontend (`nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`).
  A full CSP comes once the 3D and image origins are fixed.
- Containers run as a non-root user.

## Key decisions and version constraints

| Decision                         | Reason                                                                         |
| -------------------------------- | ------------------------------------------------------------------------------ |
| TypeScript **6.0.x** (not 7.x)   | `typescript-eslint` / `eslint-config-next` support `<6.1`                      |
| React **19.3.x**                 | `@react-three/fiber` 9.8 supports `react >=19 <19.4`                           |
| `@playwright/test` 1.63.0        | Matches the Chromium build preinstalled in the dev environment; CI installs its own |
| psycopg 3 rather than asyncpg    | One driver for async app and sync Alembic tooling                              |
| uv for Python                    | Fast, lockfile-based (`uv.lock`), reproducible Docker builds                    |
| `output: "standalone"` opt-in    | Only the Docker build sets `NEXT_OUTPUT=standalone`; Vercel and `next start` use the default |
| shadcn/ui as owned source        | Components live in `src/components/ui`; no runtime dependency on the registry  |
