import { ContactDetails } from "@/components/contact/contact-details";
import { ContactForm } from "@/components/contact/contact-form";
import { MapEmbed } from "@/components/contact/map-embed";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Section, SectionHeading } from "@/components/sections/section";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Contact",
  description: "Get in touch about newborn, baby, maternity and family photography sessions.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <div className="container-page flex flex-col gap-10 pt-12 sm:pt-16">
        <Breadcrumbs items={[{ name: "Contact", path: "/contact" }]} />
        <SectionHeading
          as="h1"
          eyebrow="Contact"
          title="We'd love to hear from you"
          description="Questions about sessions, dates or packages? Send a message and we'll reply personally."
        />
      </div>
      <Section className="!pt-12">
        <div className="container-page grid gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <section aria-labelledby="form-heading">
            <h2 id="form-heading" className="sr-only">
              Send a message
            </h2>
            <ContactForm />
          </section>
          <section aria-labelledby="studio-heading" className="flex flex-col gap-8">
            <h2 id="studio-heading" className="text-3xl">
              Studio details
            </h2>
            <ContactDetails />
          </section>
        </div>
      </Section>
      <Section tone="surface" aria-labelledby="map-heading">
        <div className="container-page flex flex-col gap-8">
          <h2 id="map-heading" className="text-3xl">
            Find the studio
          </h2>
          <MapEmbed />
        </div>
      </Section>
    </>
  );
}
