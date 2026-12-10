import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { CategoryCard } from "@/components/categories/category-card";
import { ContactDetails } from "@/components/contact/contact-details";
import { FaqAccordion } from "@/components/faq/faq-accordion";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { Hero } from "@/components/hero/hero";
import { Reveal } from "@/components/motion/reveal";
import { PackageCard } from "@/components/packages/package-card";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Section, SectionHeading } from "@/components/sections/section";
import { StudioIntro } from "@/components/sections/studio-intro";
import { WhyChoose } from "@/components/sections/why-choose";
import { JsonLd } from "@/components/seo/json-ld";
import { TestimonialCard } from "@/components/testimonials/testimonial-card";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { categories } from "@/content/categories";
import { faqPreview } from "@/content/faqs";
import { featuredGallery } from "@/content/gallery";
import { demoImage } from "@/content/images";
import { popularPackages } from "@/content/packages";
import { testimonials } from "@/content/testimonials";
import { businessJsonLd, createMetadata } from "@/lib/seo";

export const metadata = {
  ...createMetadata({
    title: "Newborn, Baby & Maternity Photography",
    description: siteConfig.description,
    path: "/",
  }),
  title: { absolute: `${siteConfig.name} | ${siteConfig.tagline}` },
};

function SectionLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 font-medium text-primary underline-offset-4 hover:underline"
    >
      {children}
      <ArrowRight
        aria-hidden
        className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
      />
    </Link>
  );
}

export default function HomePage() {
  return (
    <>
      <JsonLd data={businessJsonLd()} />

      <Hero
        size="home"
        withSceneSlot
        image={demoImage("hero-home")}
        eyebrow="Newborn · Baby · Maternity · Family"
        title={siteConfig.tagline}
        description="Gentle, safety-first photography for your family's earliest chapters, in a warm studio made for little ones."
        actions={
          <>
            <Button asChild size="lg">
              <Link href="/booking">Book a Photoshoot</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/gallery">Explore Gallery</Link>
            </Button>
          </>
        }
      />

      <Section aria-labelledby="categories-heading">
        <div className="container-page flex flex-col gap-12">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              id="categories-heading"
              eyebrow="Photography"
              title="Sessions for every little chapter"
              description="From the first days at home to first birthdays and family portraits."
            />
            <SectionLink href="/packages">Compare packages</SectionLink>
          </div>
          <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {categories.map((category, i) => (
              <Reveal as="li" key={category.slug} delay={i * 0.06}>
                <CategoryCard category={category} />
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="surface" aria-labelledby="gallery-heading">
        <div className="container-page flex flex-col gap-12">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading id="gallery-heading" eyebrow="Featured work" title="A glimpse of the gallery" />
            <SectionLink href="/gallery">View the full gallery</SectionLink>
          </div>
          <GalleryGrid images={featuredGallery} />
        </div>
      </Section>

      <Section aria-labelledby="packages-heading">
        <div className="container-page flex flex-col gap-12">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              id="packages-heading"
              eyebrow="Popular packages"
              title="Thoughtfully planned sessions"
              description="Clear, all-inclusive packages. Every session includes hand-edited photographs in a private online gallery."
            />
            <SectionLink href="/packages">See all packages</SectionLink>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {popularPackages.map((pkg, i) => (
              <Reveal key={pkg.id} delay={i * 0.08} className="h-full">
                <PackageCard pkg={pkg} showAddOns={false} />
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="surface" aria-labelledby="why-heading">
        <div className="container-page flex flex-col gap-12">
          <SectionHeading
            id="why-heading"
            eyebrow="Why families choose us"
            title="Calm, careful and completely baby-led"
            align="center"
          />
          <WhyChoose />
        </div>
      </Section>

      <Section aria-label="About the studio">
        <div className="container-page">
          <StudioIntro />
        </div>
      </Section>

      <Section tone="surface" aria-labelledby="testimonials-heading">
        <div className="container-page flex flex-col gap-12">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              id="testimonials-heading"
              eyebrow="Kind words"
              title="What families say"
              description="Sample reviews shown for this template. Replace with genuine, permission-given reviews."
            />
            <SectionLink href="/testimonials">Read more reviews</SectionLink>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.slice(0, 3).map((t, i) => (
              <Reveal key={t.id} delay={i * 0.08} className="h-full">
                <TestimonialCard testimonial={t} />
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <CtaBanner />

      <Section tone="surface" aria-labelledby="faq-heading">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading id="faq-heading" eyebrow="Questions" title="Good to know before you book">
            <SectionLink href="/faq">All frequently asked questions</SectionLink>
          </SectionHeading>
          <FaqAccordion items={faqPreview} />
        </div>
      </Section>

      <Section aria-labelledby="contact-heading">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <SectionHeading
            id="contact-heading"
            eyebrow="Visit the studio"
            title="Say hello"
            description="Tell us about your little one and the session you have in mind. We reply to every enquiry personally."
          >
            <div className="flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/contact">Send an enquiry</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/booking">Book a Photoshoot</Link>
              </Button>
            </div>
          </SectionHeading>
          <ContactDetails />
        </div>
      </Section>
    </>
  );
}
