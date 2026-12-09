# API documentation

Interactive docs are generated from the code and always current:

- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`
- OpenAPI JSON: `http://localhost:8000/openapi.json`

These are disabled when `DOCS_ENABLED=false` (recommended in production).

## Conventions

| Topic          | Convention                                                                                 |
| -------------- | ------------------------------------------------------------------------------------------ |
| Base path      | Feature endpoints live under `/api/v1`. Health probes are unversioned under `/health`     |
| Format         | JSON, `snake_case` fields, ISO-8601 timestamps in UTC                                      |
| Request ID     | Send `X-Request-ID` (1-64 chars `[A-Za-z0-9._-]`) or one is generated; always echoed back |
| Errors         | Uniform envelope (below)                                                                   |
| Pagination     | *Planned:* `?page=1&page_size=20` → `{ "items": [], "total": 0, "page": 1, "page_size": 20 }` |
| Auth           | *Planned (Phase 2):* admin session cookie + CSRF token header `X-CSRF-Token`               |

### Error envelope

Every error, whether validation, domain, HTTP or unexpected, has this shape:

```json
{
  "error": {
    "code": "conflict",
    "message": "Slot already booked",
    "details": { "slot": "10:00" },
    "request_id": "1da39f03b0b54326a17f3bd41885bd40"
  }
}
```

| Status | `code`               | When                                                  |
| ------ | -------------------- | ----------------------------------------------------- |
| 400    | `bad_request`        | Generic domain error                                  |
| 401    | `unauthorized`       | Missing or invalid authentication                     |
| 403    | `permission_denied`  | Authenticated but not allowed                         |
| 404    | `not_found`          | Unknown resource or route                             |
| 409    | `conflict`           | e.g. time slot already booked                         |
| 422    | `validation_error`   | Request failed validation; `details` lists each field |
| 500    | `internal_error`     | Unexpected failure; details are logged, never returned |

## Endpoints (Phase 1)

### `GET /health/live`

Liveness probe with no dependencies. Use for container and Cloud Run liveness checks.

```json
200 OK
{ "status": "ok", "service": "Baby Studio API", "version": "0.1.0" }
```

### `GET /health/ready`

Readiness probe that checks the database (`SELECT 1`, 3 s timeout).

```json
200 OK                 { "status": "ok",          "checks": { "database": "ok" } }
503 Service Unavailable { "status": "unavailable", "checks": { "database": "unavailable" } }
```

### Frontend: `GET /api/health` (Next.js)

```json
200 OK
{ "status": "ok", "service": "baby-studio-frontend" }
```

## Planned endpoint groups (Phase 2+)

`/api/v1/auth`, `/users`, `/customers`, `/appointments`, `/availability`, `/categories`, `/gallery`,
`/packages`, `/testimonials`, `/blog`, `/enquiries`, `/notifications`, `/admin/analytics`.
This document will be extended as each module is implemented.
