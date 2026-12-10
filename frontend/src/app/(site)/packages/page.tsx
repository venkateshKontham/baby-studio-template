import { Info } from "lucide-react";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PackageCard } from "@/components/packages/package-card";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Section, SectionHeading } from "@/components/sections/section";
import { categories } from "@/content/categories";
import { addOns, packagesForCategory, PRICES_ARE_DEMO } from "@/content/packages";
import { formatPrice } from "@/lib/format";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Packages & Pricing",
  description:
    "Newborn, milestone, cake smash, maternity and family photography packages, with durations, edited photos and add-ons.",
  path: "/packages",
});

export default function PackagesPage() {
  return (
    <>
      <div className="container-page flex flex-col gap-8 pt-12 sm:pt-16">
        <Breadcrumbs items={[{ name: "Packages", path: "/packages" }]} />
        <SectionHeading
          as="h1"
          eyebrow="Packages"
          title="Simple, all-inclusive packages"
          description="Every package includes a planning call, a relaxed studio session and hand-edited photographs in a private online gallery."
        />
        {PRICES_ARE_DEMO ? (
          <p
            className="flex max-w-2xl items-start gap-3 rounded-theme border border-dashed border-foreground/30 p-4 text-sm"
            data-testid="demo-prices-note"
          >
            <Info aria-hidden className="mt-0.5 size-4 shrink-0" />
            Prices shown are demo figures for this template and are not a quotation. Set real prices in
            src/content/packages.ts.
          </p>
        ) : null}
        <nav aria-label="Jump to category" className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <a
              key={c.slug}
              href={`#${c.slug}`}
              className="rounded-pill border border-border px-4 py-2 text-sm hover:border-primary hover:text-primary"
            >
              {c.shortName}
            </a>
          ))}
        </nav>
      </div>

      {categories.map((category, i) => (
        <Section
          key={category.slug}
          id={category.slug}
          tone={i % 2 ? "surface" : "default"}
          aria-labelledby={`${category.slug}-heading`}
          className="scroll-mt-24"
        >
          <div className="container-page flex flex-col gap-10">
            <SectionHeading
              id={`${category.slug}-heading`}
              eyebrow={category.idealAge}
              title={category.name}
              description={category.summary}
            />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {packagesForCategory(category.slug).map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} />
              ))}
            </div>
          </div>
        </Section>
      ))}

      <Section aria-labelledby="addons-heading">
        <div className="container-page flex flex-col gap-10">
          <SectionHeading
            id="addons-heading"
            eyebrow="Extras"
            title="Add-ons"
            description="Available with selected packages. Ask us if you'd like something not listed."
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {addOns.map((a) => (
              <li
                key={a.id}
                className="flex flex-col gap-1 rounded-theme-lg border border-border bg-card p-6"
              >
                <span className="flex items-baseline justify-between gap-4">
                  <span className="font-display text-xl">{a.name}</span>
                  <span className="shrink-0">{formatPrice(a.price)}</span>
                </span>
                {a.unit ? <span className="text-sm text-muted-foreground">{a.unit}</span> : null}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <CtaBanner />
    </>
  );
}
