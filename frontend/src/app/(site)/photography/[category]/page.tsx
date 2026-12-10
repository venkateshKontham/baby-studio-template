import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Check } from "lucide-react";

import { FaqAccordion } from "@/components/faq/faq-accordion";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { Hero } from "@/components/hero/hero";
import { Spinner } from "@/components/feedback/feedback";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Reveal } from "@/components/motion/reveal";
import { PackageCard } from "@/components/packages/package-card";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Section, SectionHeading } from "@/components/sections/section";
import { Button } from "@/components/ui/button";
import { categories, getCategory } from "@/content/categories";
import { faqsForCategory } from "@/content/faqs";
import { galleryForCategory } from "@/content/gallery";
import { packagesForCategory } from "@/content/packages";
import { createMetadata } from "@/lib/seo";

/** One reusable template renders every photography category (content lives in src/content/categories.ts). */
export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/photography/[category]">): Promise<Metadata> {
  const category = getCategory((await params).category);
  if (!category) return {};
  return createMetadata({
    title: category.name,
    description: category.summary,
    path: `/photography/${category.slug}`,
    image: category.heroImage,
  });
}

/*
 * URL data (params) is read inside <Suspense>, so every link to this route shares
 * one prefetched App Shell. Known slugs are still fully prerendered at build time.
 */
export default function CategoryPage({ params }: PageProps<"/photography/[category]">) {
  return (
    <Suspense fallback={<PageFallback />}>
      <CategoryContent params={params} />
    </Suspense>
  );
}

function PageFallback() {
  return (
    <div className="container-page flex min-h-[60vh] items-center justify-center">
      <Spinner label="Loading page" />
    </div>
  );
}

async function CategoryContent({ params }: { params: PageProps<"/photography/[category]">["params"] }) {
  const category = getCategory((await params).category);
  if (!category) notFound();

  const gallery = galleryForCategory(category.slug);
  const pkgs = packagesForCategory(category.slug);
  const faqs = faqsForCategory(category.slug);
  const enquiry = { category: category.name, page: category.name };

  return (
    <>
      <Hero
        image={category.heroImage}
        topSlot={
          <Breadcrumbs
            items={[
              { name: "Photography", path: "/gallery" },
              { name: category.shortName, path: `/photography/${category.slug}` },
            ]}
          />
        }
        eyebrow={category.idealAge}
        title={category.name}
        description={category.tagline}
        actions={
          <>
            <Button asChild size="lg">
              <Link href={`/booking?category=${category.slug}`}>
                Book a {category.shortName.toLowerCase()} session
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href={`/gallery?category=${category.slug}`}>See the gallery</Link>
            </Button>
          </>
        }
      />

      <Section aria-labelledby="about-session">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <SectionHeading
            id="about-session"
            eyebrow="The session"
            title={`About ${category.shortName.toLowerCase()} sessions`}
          >
            <div className="prose-studio">
              {category.description.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </SectionHeading>
          <ul className="grid gap-6 sm:grid-cols-2" aria-label="Benefits">
            {category.benefits.map((b, i) => (
              <Reveal
                as="li"
                key={b.title}
                delay={i * 0.06}
                className="rounded-theme-lg border border-border bg-card p-6"
              >
                <Check aria-hidden className="size-5 text-primary" />
                <h3 className="mt-3 text-2xl">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="surface" aria-labelledby="sample-gallery">
        <div className="container-page flex flex-col gap-12">
          <SectionHeading
            id="sample-gallery"
            eyebrow="Sample gallery"
            title={`${category.shortName} moments`}
          />
          <GalleryGrid images={gallery} columns={2} />
        </div>
      </Section>

      {pkgs.length > 0 ? (
        <Section aria-labelledby="related-packages">
          <div className="container-page flex flex-col gap-12">
            <SectionHeading
              id="related-packages"
              eyebrow="Packages"
              title={`${category.shortName} packages`}
            />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {pkgs.map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} />
              ))}
            </div>
          </div>
        </Section>
      ) : null}

      {faqs.length > 0 ? (
        <Section tone="surface" aria-labelledby="category-faqs">
          <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.4fr]">
            <SectionHeading id="category-faqs" eyebrow="Questions" title="Frequently asked" />
            <FaqAccordion items={faqs} />
          </div>
        </Section>
      ) : null}

      <CtaBanner
        title={`Ready to book your ${category.shortName.toLowerCase()} session?`}
        bookingHref={`/booking?category=${category.slug}`}
        enquiry={enquiry}
      />
    </>
  );
}
