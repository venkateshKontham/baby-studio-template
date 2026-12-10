import Link from "next/link";
import { SearchX } from "lucide-react";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SkipLink } from "@/components/layout/skip-link";
import { EmptyState } from "@/components/feedback/feedback";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <>
      <SkipLink />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="container-page py-24 outline-none">
        <h1 className="sr-only">Page not found</h1>
        <EmptyState
          icon={SearchX}
          title="We couldn't find that page"
          description="The link may be out of date, or the page may have moved."
          action={
            <div className="flex flex-wrap justify-center gap-3">
              <Button asChild>
                <Link href="/">Back to home</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/gallery">Explore the gallery</Link>
              </Button>
            </div>
          }
        />
      </main>
      <SiteFooter />
    </>
  );
}
