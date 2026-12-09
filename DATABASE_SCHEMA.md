# Database schema

- **Engine:** PostgreSQL 16 (local: `postgres:16-alpine`; production: a managed instance such as Cloud SQL).
- **Access:** SQLAlchemy 2 (async) with the psycopg 3 driver.
- **Migrations:** Alembic (`backend/alembic/`). Files are named `YYYYMMDD_<rev>_<slug>.py`.

## Current schema (Phase 1)

| Revision | Description                                                      |
| -------- | ---------------------------------------------------------------- |
| `0001`   | Baseline: empty schema. Creates only Alembic's `alembic_version` |

CI and the test suite run `upgrade head → downgrade base → upgrade head` against a real PostgreSQL database.

## Conventions

- Table names are plural `snake_case`. Primary keys are `id` (UUID, generated server-side) unless there is a reason not to.
- Every table has `created_at` and `updated_at` (`timestamptz`), via `TimestampMixin` in `app/db/base.py`.
- Constraint names follow a fixed convention (`pk_`, `fk_`, `uq_`, `ix_`, `ck_`), so migrations are deterministic.
- Money is stored as integer minor units (`price_cents`) plus a `currency` code. Never floats.
- Statuses are PostgreSQL enums or check-constrained text.
- Personal data (customer contact details, children's photos) is kept to the minimum needed and covered by the
  retention policy defined in Phase 2.

## Planned data model (Phase 2+, subject to review)

```
users ──< (role: admin | staff)
customers ──< appointments >── packages >── photography_categories
                     │
                     └── time slot: (starts_at, ends_at)
photography_categories ──< gallery_images (consent_obtained, is_public)
testimonials (consent_obtained, is_published, is_demo)
blog_posts, enquiries, notifications, site_settings (default_theme, contact info)
```

| Table                   | Key columns (indicative)                                                                    |
| ----------------------- | ------------------------------------------------------------------------------------------- |
| `users`                 | `email` (unique, citext), `password_hash` (Argon2), `role`, `is_active`, `last_login_at`    |
| `customers`             | `full_name`, `email`, `phone`, `notes`                                                      |
| `photography_categories`| `slug` (unique), `name`, `description`, `sort_order`, `is_active`                           |
| `packages`              | `category_id`, `name`, `price_cents`, `currency`, `duration_minutes`, `inclusions` (jsonb), `is_active` |
| `appointments`          | `customer_id`, `package_id`, `starts_at`, `ends_at`, `status` (pending, confirmed, completed, cancelled), `idempotency_key` (unique) |
| `availability_rules`    | weekly opening hours, slot length, blackout dates                                            |
| `gallery_images`        | `category_id`, `storage_key`, `alt_text`, `is_public` (default **false**), `consent_obtained_at`, `consent_recorded_by` |
| `testimonials`          | `author_display_name`, `body`, `rating`, `is_published`, `is_demo`, `consent_obtained_at`   |
| `blog_posts`            | `slug` (unique), `title`, `body`, `status`, `published_at`                                  |
| `enquiries`             | `name`, `email`, `phone`, `message`, `source` (web, whatsapp), `status`                     |
| `notifications`         | `channel` (email), `recipient`, `template`, `status`, `sent_at`, `error`                    |
| `site_settings`         | single row: `default_theme`, display contact info, social links                             |

### Double-booking guarantee

The appointments table will carry a database-level constraint so that only one *active* appointment exists per
slot:

```sql
CREATE UNIQUE INDEX uq_appointments_active_slot
  ON appointments (starts_at)
  WHERE status IN ('pending', 'confirmed');
```

If sessions can have different lengths, an exclusion constraint
(`EXCLUDE USING gist (tstzrange(starts_at, ends_at) WITH &&) WHERE (status IN ('pending','confirmed'))`,
which needs `btree_gist`) prevents overlapping bookings. The service maps the resulting integrity error to
`409 Conflict`. This holds under concurrency because PostgreSQL enforces it inside the transaction.

### Publication safeguards

`gallery_images.is_public` and `testimonials.is_published` can only be set to true when the corresponding
`consent_obtained_at` is set. This will be enforced by a `CHECK` constraint as well as in the service layer.
