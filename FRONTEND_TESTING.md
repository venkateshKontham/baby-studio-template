# Frontend testing

All commands run from `frontend/`.

| Command | What it runs |
| ------- | ------------ |
| `npm run typecheck` | TypeScript (strict) |
| `npm run lint` | ESLint (Next.js core-web-vitals, TypeScript, React hooks rules) |
| `npm run format:check` | Prettier with Tailwind class sorting |
| `npm run test:unit` | Vitest unit tests |
| `npm run build` | Production build (every page is prerendered) |
| `npm run test:e2e` | Playwright end-to-end, accessibility and responsive tests |

CI (`.github/workflows/ci.yml`) runs all of these on every push and pull request.

## Unit tests (Vitest)

`tests/unit/`, configured in `vitest.config.mts` (`@/` alias to `src/`).

| File | Covers |
| ---- | ------ |
| `validation.test.ts` | Indian mobile formats accepted and rejected, normalisation to `+91XXXXXXXXXX`, required fields, consent, contact form rules |
| `whatsapp.test.ts` | Number normalisation, invalid numbers treated as not configured, `wa.me` URL and message encoding |
| `format.test.ts` | INR prices, durations, slot times, date keys |
| `booking-service.test.ts` | Booking window and weekday rules, deterministic demo slots, demo-only references, validation failures |
| `content.test.ts` | Every image exists in `public/` and has alt text, package/add-on references, unique ids, reviews flagged as samples, every theme id has CSS tokens |

## End-to-end tests (Playwright)

`tests/e2e/`, configured in `playwright.config.ts`. Two projects: desktop Chrome and Pixel 7 (mobile).
By default Playwright serves the production build with `next start`, so build first:

```bash
npm run build
npm run test:e2e
```

To test a server that is already running: `PLAYWRIGHT_BASE_URL=http://localhost:3000 npm run test:e2e`.
To start the built app on another port: `PLAYWRIGHT_PORT=3300 npm run test:e2e`.
First run on a new machine: `npx playwright install --with-deps chromium`.

| File | Covers |
| ---- | ------ |
| `home.spec.ts` | Health endpoint, hero heading and CTAs, all home sections, structured data, 3D scene slot |
| `routes.spec.ts` | All 17 routes: status 200, one `<h1>`, description, canonical, Open Graph, no images without `alt`, no console errors; real 404s for unknown pages and slugs; sitemap and robots |
| `theme.spec.ts` | Default theme, each theme applies distinct tokens, active-theme indicator, persistence across reload and navigation, dark `color-scheme`, no hydration warnings, invalid stored value ignored |
| `gallery.spec.ts` | Filters and URL sync, `?category=` preselection, lightbox buttons, arrow keys, wrap-around, Escape, focus returned to the photo, lazy loading |
| `booking.spec.ts` | Per-step validation, email and Indian mobile errors, full demo flow to the success screen with the "not sent or stored" notice, package CTA preselection |
| `contact.spec.ts` | Contact form validation and demo success, unconfigured WhatsApp/contact details show setup notices and no `wa.me` or `tel:` links, FAQ search, filters and keyboard accordion |
| `responsive.spec.ts` | No horizontal overflow on 8 key pages at 360, 390, 768, 1024 and 1440 px; mobile menu open, close, focus return and navigation; skip link |
| `a11y.spec.ts` | axe-core WCAG 2.1 A/AA scan of 8 key pages in each of the four themes |

The desktop-only checks (responsive widths, axe, skip link) are skipped in the mobile project, which is why
a full run reports some skipped tests.

### WhatsApp and contact configuration

The e2e suite runs with no `NEXT_PUBLIC_WHATSAPP_NUMBER` or studio details, as a fresh clone does, and
verifies that nothing is invented: the floating button is absent and setup notices are shown. Link generation
for a configured number is covered by `whatsapp.test.ts`, so no test embeds a real phone number.

To check a configured build by hand, use an obviously fictional number:

```bash
NEXT_PUBLIC_WHATSAPP_NUMBER=911111111111 npm run build
npm run start
```

### Writing tests

- Prefer roles, labels and `data-testid` hooks already in the components (`theme-selector`,
  `theme-option-<id>`, `gallery-item`, `filter-<category>`, `lightbox`, `next-step`, `booking-success`, ...).
- With Cache Components, Next keeps the previous page mounted but hidden after a client navigation. Use
  visible locators (`:visible`, or scope to `main`) when a link appears on several pages.
- Radix menus animate closed; wait for `getByRole("menu")` to have count 0 before reopening one
  (`tests/e2e/helpers.ts` does this).
