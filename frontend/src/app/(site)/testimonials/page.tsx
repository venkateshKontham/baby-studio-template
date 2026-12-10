import { Info } from "lucide-react";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Reveal } from "@/components/motion/reveal";
import { CtaBanner } from "@/components/sections/cta-banner";
import { SectionHeading } from "@/components/sections/section";
import { TestimonialCard } from "@/components/testimonials/testimonial-card";
import { testimonials } from "@/content/testimonials";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Reviews",
  description: "What families say about their newborn, baby, maternity and family photography sessions.",
  path: "/testimonials",
});

export default function TestimonialsPage() {
  return (
    <>
      <div className="container-page flex flex-col gap-10 pt-12 pb-8 sm:pt-16">
        <Breadcrumbs items={[{ name: "Reviews", path: "/testimonials" }]} />
        <SectionHeading as="h1" eyebrow="Reviews" title="Kind words from families" />
        <p
          className="flex max-w-2xl items-start gap-3 rounded-theme border border-dashed border-foreground/30 p-4 text-sm"
          data-testid="sample-reviews-note"
        >
          <Info aria-hidden className="mt-0.5 size-4 shrink-0" />
          These are sample reviews written for the template, not real customer feedback. Replace them only
          with genuine reviews that clients have agreed to publish.
        </p>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal as="li" key={t.id} delay={(i % 3) * 0.08} className="h-full">
              <TestimonialCard testimonial={t} />
            </Reveal>
          ))}
        </ul>
      </div>
      <CtaBanner />
    </>
  );
}
