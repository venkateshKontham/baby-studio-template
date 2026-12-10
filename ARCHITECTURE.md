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
| Styling     | Tailwind CSS 4 with CSS-variable design tokens; shadcn/ui-style primitives on Radix (`src/components/ui`) |
| Motion      | Framer Motion (reveals, page transitions, hover, dialogs); GSAP + ScrollTrigger only for the hero parallax |
| Forms       | Zod schemas shared by the booking and contact forms (`src/lib/validation.ts`) |
| Testing     | Vitest (unit), Playwright (e2e, desktop Chrome + Pixel 7), axe-core (accessibility) |

```
src/
├── app/
│   ├── layout.tsx          html/body, fonts, theme init script, providers
│   ├── (site)/             public website: layout (header/footer/WhatsApp), template (page transition),
│   │                       loading, error, and every page
│   ├── not-found.tsx, global-error.tsx, sitemap.ts, robots.ts, api/health
├── proxy.ts                returns a real 404 for unknown /photography/* and /blog/* slugs
├── components/             ui/ primitives, layout/, hero/, gallery/, booking/, contact/, faq/, ...
├── config/                 site.ts (brand, navigation, contact config from env), booking.ts (hours, slots)
├── content/                typed demo content: categories, gallery, packages, testimonials, faqs, blog
├── services/               booking + enquiry service interfaces with demo adapters
├── lib/                    env, format, validation, whatsapp, seo helpers
└── themes/                 theme registry, provider/useTheme, init script, CSS tokens
```

**Server and client boundaries.** Pages and most sections are Server Components and are prerendered at build
time. Client Components are limited to interactive leaves: header/mobile nav, theme selector, gallery grid and
lightbox, filters, FAQ search, booking wizard, contact form, motion wrappers. Components that read the URL
(`useSearchParams` in the gallery and booking pages, `params` in the dynamic routes) sit inside `<Suspense>`, as
Cache Components requires, so the shared App Shell can be prefetched once per route.

**Content is data.** Pages render typed records from `src/content/*`; nothing is hardcoded in components.
Replacing demo content with real content means editing those files (see FRONTEND_GUIDE.md).

**Services.** `getBookingService()` and `getEnquiryService()` return interfaces (`BookingService`,
`EnquiryService`). Phase 2 ships only demo adapters, which validate and simulate latency but **send and store
nothing**, and every success screen says so. The API adapters (`POST /api/v1/bookings`, `/api/v1/enquiries`)
are added in the backend-integration phase by changing the factory only.

### Theme architecture

See [THEME_SYSTEM.md](THEME_SYSTEM.md) for the full guide. In short:

- **Single registry:** `src/themes/themes.ts` lists theme ids, labels and metadata. `src/themes/themes.css`
  defines the same semantic CSS variables (`--primary`, `--background`, `--radius`, `--font-display`, ...)
  for each `[data-theme="..."]`, mapped to Tailwind utilities in `globals.css` (`@theme inline`).
- **Components are theme-agnostic:** they use semantic utilities (`bg-primary`, `font-display`, `rounded-theme`).
  No page is duplicated per theme, and functionality never depends on the theme.
- **Source of truth:** the `data-theme` attribute on `<html>`. An inline script in `<head>` applies the stored
  preference **before first paint** (no flash), validating it against the whitelist. `useTheme()` subscribes to
  that attribute with `useSyncExternalStore`, so there is no duplicated React state and no hydration mismatch.
- **Persistence:** `localStorage` (`baby-studio-theme`). Reading a cookie on the server was rejected
  deliberately: it would make every route dynamic and lose static prerendering.
- **Planned:** the admin "Theme configuration" will set the site-wide *default* via the API; visitor
  preference still overrides it.

### 3D experience (Phase 3)

Phase 2 ships the integration point, not the scene: the home hero renders `HeroSceneSlot`
(`src/components/hero/hero-scene-slot.tsx`), an absolutely positioned layer marked `data-scene-slot` that
reports whether 3D should run (`data-3d-capable`: WebGL available, no reduced-motion preference, no Save-Data).
Phase 3 mounts a React Three Fiber scene there with `next/dynamic` (`ssr: false`) behind `Suspense`; the
photographic hero remains the fallback.

The 3D packages were **removed in Phase 2** because nothing used them yet. Reinstall in Phase 3 at versions
compatible with React 19.3: `three@0.187.0`, `@react-three/fiber@9.8.2`, `@react-three/drei@10.7.9`,
`@types/three@0.187.0` (dev).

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
- Frontend forms validate for user experience only; the API will re-validate everything. Booking and contact
  forms currently send nothing anywhere (demo adapters).
- WhatsApp links are built from a configured, normalised number only, with an `encodeURIComponent`-encoded
  message; social and map URLs must be `https://` (map: Google Maps embed URLs only).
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
| Theme in `localStorage`, applied by an inline head script | Keeps every page statically prerendered with no theme flash |
| Custom booking calendar          | Small, keyboard-accessible grid themed by tokens; avoids a date-picker dependency |
| Zod without a form library       | Two forms; plain state + shared schemas is simpler than adding react-hook-form |
| Demo images generated from SVG (`npm run images:demo`) | No stock photos or real children in the repository; deterministic, labelled "Demo" |
| `proxy.ts` for unknown slugs     | Streamed pages keep a 200 status after `notFound()`; the proxy returns a real 404 |
