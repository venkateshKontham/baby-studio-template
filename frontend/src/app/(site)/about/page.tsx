import Link from "next/link";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Section, SectionHeading } from "@/components/sections/section";
import { StudioIntro } from "@/components/sections/studio-intro";
import { WhyChoose } from "@/components/sections/why-choose";
import { Button } from "@/components/ui/button";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "About the Studio",
  description: "A warm, baby-safe photography studio for newborn, milestone, maternity and family portraits.",
  path: "/about",
});

const values = [
  {
    title: "Safety above every photograph",
    body: "No pose is worth a risk. Newborn safety training, supported poses and composites come as standard.",
  },
  {
    title: "Privacy by default",
    body: "Your gallery is private. We never publish images of your child without your separate written consent.",
  },
  {
    title: "Photographs that last",
    body: "Natural, timeless edits and archival prints, made to be handed down.",
  },
];

export default function AboutPage() {
  return (
    <>
      <div className="container-page flex flex-col gap-10 pt-12 sm:pt-16">
        <Breadcrumbs items={[{ name: "About", path: "/about" }]} />
        <SectionHeading
          as="h1"
          eyebrow="About"
          title="A studio made for little ones"
          description="Baby Studio is a calm, unhurried space for photographing the earliest chapters of family life."
        />
      </div>
      <Section className="!pt-14">
        <div className="container-page">
          <StudioIntro showLink={false} />
        </div>
      </Section>
      <Section tone="surface" aria-labelledby="values-heading">
        <div className="container-page flex flex-col gap-12">
          <SectionHeading id="values-heading" eyebrow="What we believe" title="Our promises" />
          <ul className="grid gap-6 md:grid-cols-3">
            {values.map((v) => (
              <li key={v.title} className="rounded-theme-lg border border-border bg-card p-7">
                <h3 className="text-2xl">{v.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{v.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <Section aria-labelledby="why-heading">
        <div className="container-page flex flex-col gap-12">
          <SectionHeading id="why-heading" eyebrow="The studio" title="Why families choose us" />
          <WhyChoose />
          <div>
            <Button asChild variant="outline">
              <Link href="/gallery">Explore the gallery</Link>
            </Button>
          </div>
        </div>
      </Section>
      <CtaBanner />
    </>
  );
}
