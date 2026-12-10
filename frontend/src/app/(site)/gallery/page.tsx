import { Suspense } from "react";

import { Spinner } from "@/components/feedback/feedback";
import { GalleryExplorer } from "@/components/gallery/gallery-explorer";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { CtaBanner } from "@/components/sections/cta-banner";
import { SectionHeading } from "@/components/sections/section";
import { galleryImages } from "@/content/gallery";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Gallery",
  description:
    "Newborn, milestone, cake smash, maternity and family photography. Browse the gallery by session type.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <div className="container-page flex flex-col gap-10 pt-12 pb-20 sm:pt-16">
        <Breadcrumbs items={[{ name: "Gallery", path: "/gallery" }]} />
        <SectionHeading
          as="h1"
          eyebrow="Gallery"
          title="Little moments, beautifully kept"
          description="Filter by session type and select any photograph to view it larger. All images shown are demo illustrations for this template."
        />
        {/* useSearchParams (?category=) requires a Suspense boundary; the fallback still shows every image. */}
        <Suspense
          fallback={
            <div className="flex flex-col gap-8">
              <Spinner label="Loading filters" />
              <GalleryGrid images={galleryImages} />
            </div>
          }
        >
          <GalleryExplorer images={galleryImages} />
        </Suspense>
      </div>
      <CtaBanner />
    </>
  );
}
