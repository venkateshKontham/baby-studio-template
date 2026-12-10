import { FaqExplorer } from "@/components/faq/faq-explorer";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { CtaBanner } from "@/components/sections/cta-banner";
import { SectionHeading } from "@/components/sections/section";
import { JsonLd } from "@/components/seo/json-ld";
import { faqs } from "@/content/faqs";
import { createMetadata, faqJsonLd } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Frequently Asked Questions",
  description: "Booking, newborn safety, photo delivery and pricing questions, answered.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <div className="container-page flex flex-col gap-10 pt-12 pb-8 sm:pt-16">
        <Breadcrumbs items={[{ name: "FAQ", path: "/faq" }]} />
        <SectionHeading
          as="h1"
          eyebrow="FAQ"
          title="Frequently asked questions"
          description="Search, or browse by topic."
        />
        <div className="max-w-3xl">
          <FaqExplorer items={faqs} />
        </div>
      </div>
      <CtaBanner title="Still have a question?" description="Send us a message and we'll be happy to help." />
    </>
  );
}
