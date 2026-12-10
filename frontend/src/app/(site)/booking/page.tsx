import { Suspense } from "react";

import { BookingWizard } from "@/components/booking/booking-wizard";
import { Spinner } from "@/components/feedback/feedback";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { SectionHeading } from "@/components/sections/section";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Book a Photoshoot",
  description:
    "Request a newborn, milestone, cake smash, maternity or family photography session in a few simple steps.",
  path: "/booking",
});

export default function BookingPage() {
  return (
    <div className="container-page flex flex-col gap-10 pt-12 pb-24 sm:pt-16">
      <Breadcrumbs items={[{ name: "Book a Photoshoot", path: "/booking" }]} />
      <SectionHeading
        as="h1"
        eyebrow="Booking"
        title="Book a Photoshoot"
        description="Choose a session, a package and a preferred time. The studio confirms every request personally."
      />
      {/* Preselection reads ?category=&package=, which needs a Suspense boundary. */}
      <Suspense fallback={<Spinner label="Loading booking form" className="py-10" />}>
        <BookingWizard />
      </Suspense>
    </div>
  );
}
