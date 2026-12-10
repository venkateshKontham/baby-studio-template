# Frontend guide

The public website lives in `frontend/` (Next.js 16 App Router, TypeScript, Tailwind CSS 4).
This guide covers running it, where things live, and the everyday changes a studio makes:
contact details, WhatsApp, packages, gallery images and copy.

## Install and run

Requires Node.js 20.9+ (22 recommended).

```bash
cd frontend
cp .env.example .env.local
npm ci
npm run dev
```

Open http://localhost:3000. The backend is not needed for Phase 2: booking and contact run in demo mode.

Production build, served locally:

```bash
npm run build
npm run start
```

`NEXT_PUBLIC_*` variables are inlined at build time. After changing `.env.local`, restart `npm run dev`
or rebuild.

## Pages

| Route                                  | File (`src/app/(site)/...`)        | Notes |
| -------------------------------------- | ---------------------------------- | ----- |
| `/`                                    | `page.tsx`                         | Hero, categories, featured gallery, popular packages, why choose us, studio intro, reviews, booking CTA, FAQ preview, contact, footer |
| `/about`                               | `about/page.tsx`                   | |
| `/gallery`                             | `gallery/page.tsx`                 | Filters (`?category=`), masonry grid, lightbox |
| `/photography/{newborn,milestone,cake-smash,maternity,family}` | `photography/[category]/page.tsx` | One template for all categories |
| `/packages`                            | `packages/page.tsx`                | All packages by category, add-ons |
| `/booking`                             | `booking/page.tsx`                 | 7-step flow; accepts `?category=&package=` |
| `/testimonials`                        | `testimonials/page.tsx`            | Sample reviews, clearly labelled |
| `/blog`, `/blog/[slug]`                | `blog/...`                         | Journal list and article with related posts |
| `/contact`                             | `contact/page.tsx`                 | Form, studio details, map |
| `/faq`                                 | `faq/page.tsx`                     | Search + topic filters, FAQPage structured data |
| `/privacy-policy`, `/terms`            | `privacy-policy/`, `terms/`        | **Template text**; must be reviewed by a qualified professional |

Shared shell: `(site)/layout.tsx` (skip link, header, `<main>`, footer, floating WhatsApp button),
`(site)/template.tsx` (page transition), `(site)/loading.tsx`, `(site)/error.tsx`, `app/not-found.tsx`,
`app/global-error.tsx`. SEO: `app/sitemap.ts`, `app/robots.ts`, `lib/seo.ts` (metadata, Open Graph,
JSON-LD for the business, breadcrumbs, FAQs and articles).

## Components

| Area        | Components |
| ----------- | ---------- |
| Layout      | `layout/site-header` (desktop nav, theme selector, CTA), `layout/mobile-nav` (slide-over dialog), `layout/site-footer`, `layout/breadcrumbs`, `layout/logo`, `layout/social-links`, `layout/skip-link` |
| Theme       | `theme/theme-selector` (dropdown with active-theme indicator) |
| Hero        | `hero/hero` (photographic hero), `hero/hero-parallax` (GSAP), `hero/hero-scene-slot` (Phase 3 3D slot) |
| Content     | `categories/category-card`, `gallery/gallery-grid`, `gallery/gallery-explorer`, `gallery/lightbox`, `packages/package-card`, `testimonials/testimonial-card`, `faq/faq-accordion`, `faq/faq-explorer`, `blog/blog-card`, `blog/article-body` |
| Sections    | `sections/section` (+ `SectionHeading`), `sections/cta-banner`, `sections/why-choose`, `sections/studio-intro`, `legal/legal-page` |
| Forms       | `booking/booking-wizard`, `booking/steps`, `booking/calendar`, `booking/choice-card`, `booking/booking-summary`, `contact/contact-form`, `ui/field`, `ui/input` |
| Contact     | `contact/contact-details`, `contact/map-embed`, `whatsapp/whatsapp-button` |
| Feedback    | `feedback/feedback` (`Spinner`, `EmptyState`, `ErrorState`), `feedback/setup-notice` |
| Motion      | `motion/reveal`, `motion/page-transition` |
| Primitives  | `ui/button`, `ui/badge`, `ui/dialog`, `ui/accordion`, `ui/dropdown-menu` |

Motion respects `prefers-reduced-motion`: Framer Motion via `MotionConfig reducedMotion="user"`, GSAP via
`gsap.matchMedia`, CSS via a global reduced-motion rule.

## Configure studio details and WhatsApp

All studio details come from environment variables (`frontend/.env.example`). Nothing is invented: when a
value is empty, the site shows a "not configured" notice and hides the related feature.

| Variable | Used for | When empty |
| -------- | -------- | ---------- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap, Open Graph | Defaults to `http://localhost:3000` |
| `NEXT_PUBLIC_DEFAULT_THEME` | First-visit theme | `luxury-pastel` |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Floating chat button and "Ask on WhatsApp" links | Button hidden; setup notice on the contact page |
| `NEXT_PUBLIC_STUDIO_EMAIL`, `_PHONE`, `_ADDRESS`, `_HOURS` | Contact details, structured data | Setup notice per item |
| `NEXT_PUBLIC_MAPS_EMBED_URL` | Map on the contact page | Map placeholder |
| `NEXT_PUBLIC_INSTAGRAM_URL`, `_FACEBOOK_URL`, `_YOUTUBE_URL`, `_PINTEREST_URL` | Social icons | Icon not shown |

**WhatsApp number format:** international format, digits only: country code then number. For an Indian
mobile that is `91` followed by the 10-digit number. Spaces, `+` and a leading `00` are tolerated and
stripped; an invalid value is treated as not configured. Messages are pre-filled with the page, category and
package the visitor was looking at, and URL-encoded (`src/lib/whatsapp.ts`).

**Map:** in Google Maps, choose Share, then Embed a map, and copy only the `src` URL. It must start with
`https://www.google.com/maps/embed`.

On Vercel, set these as project environment variables. With Docker Compose, set them in the root `.env`.
For the production image (`frontend/Dockerfile`), pass them as `--build-arg` values, because they are
inlined at build time.

## Edit packages and prices

`src/content/packages.ts`:

- `packages`: one entry per package, with `category`, `name`, `description`, `price` (INR, whole rupees),
  `durationMinutes`, `editedPhotos`, `includes[]`, `addOnIds[]` and optional `popular: true`
  (popular packages appear on the home page).
- `addOns`: optional extras referenced by `addOnIds`.
- `PRICES_ARE_DEMO`: set to `false` once real prices are entered. This removes the "Demo price" labels.

`npm run test:unit` checks that every package references a valid category and existing add-ons.

## Add gallery images

Only add photographs with **recorded, written parental consent for publication**.

1. Put optimised images (WebP or JPEG, about 2000 px on the long edge) in `public/images/gallery/`.
2. Add entries to `galleryImages` in `src/content/gallery.ts`:

   ```ts
   {
     id: "newborn-ava-01",
     category: "newborn",
     caption: "Sleeping in a woven basket",
     image: {
       src: "/images/gallery/newborn-ava-01.webp",
       width: 1600,
       height: 2000,
       alt: "Newborn baby asleep in a woven basket wrapped in cream knit", // describe the photo
       isDemo: false,
     },
   }
   ```

3. Optionally list ids in `FEATURED_ORDER` for the home page. CSS columns fill top to bottom, so pair a
   portrait with a landscape per column to keep the grid even.

`width` and `height` must be the real pixel size (they set the aspect ratio and prevent layout shift).
Images are served through `next/image` (responsive sizes, lazy loading). For remote storage (Cloudinary or
GCS) add the host to `images.remotePatterns` in `next.config.ts`.

Category hero and cover images are set in `src/content/categories.ts`; blog images in `src/content/blog.ts`.
Demo images can be regenerated with `npm run images:demo` (`scripts/generate-demo-images.mjs`).

## Other content

| What | Where |
| ---- | ----- |
| Category copy, benefits, ideal age | `src/content/categories.ts` |
| Reviews | `src/content/testimonials.ts`. Replace samples only with genuine reviews the client agreed to publish, then set `isSample: false` |
| FAQs | `src/content/faqs.ts` (topics in `FAQ_TOPICS`, `src/content/types.ts`) |
| Journal articles | `src/content/blog.ts` (blocks: paragraph, heading, list, tip) |
| Navigation and footer links | `src/config/site.ts` |
| Opening days, time slots, booking window | `src/config/booking.ts` |
| Brand name, tagline, demo notice | `src/config/site.ts` |

## Booking flow

Steps: category, package, date, time, details, review, submit. Validation uses `src/lib/validation.ts`
(required fields, email, Indian mobile: optional `+91`/`91`/`0`, then 10 digits starting 6 to 9; consent).
Time slots come from `BookingService.getAvailableSlots()`; in demo mode some slots are deterministically shown
as booked, and the page labels them "Demo availability".

The demo service (`src/services/booking/demo-booking-service.ts`) **does not send or store anything**, and
the success screen says so. To connect the API later, implement `BookingService` against
`/api/v1/bookings` and return it from `getBookingService()` in `src/services/booking/index.ts`. The contact
form works the same way (`src/services/enquiry.ts`).

## Conventions

- Server Components by default; add `"use client"` only to interactive leaves.
- Any component reading `useSearchParams()` or `params` must render inside `<Suspense>` (Cache Components).
- Style with semantic tokens (`bg-primary`, `text-muted-foreground`, `rounded-theme`), never raw colours,
  so all four themes keep working.
- Professional icons come from `lucide-react`; brand icons from `components/icons/brand-icons.tsx`.
  Do not use emoji as icons.
- Every image needs meaningful `alt` text; every page exactly one `<h1>`.
