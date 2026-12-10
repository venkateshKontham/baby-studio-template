import Link from "next/link";
import { CalendarHeart } from "lucide-react";

import { PlayfulDecor } from "@/components/decor/playful-decor";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { WhatsAppEnquiryLink } from "@/components/whatsapp/whatsapp-button";
import type { EnquiryContext } from "@/lib/whatsapp";

interface CtaBannerProps {
  title?: string;
  description?: string;
  bookingHref?: string;
  enquiry?: EnquiryContext;
}

/** Booking call-to-action band used at the end of most pages. */
export function CtaBanner({
  title = "Let's capture these little moments together",
  description = "Choose your session, pick a date that suits your family, and we'll take care of the rest.",
  bookingHref = "/booking",
  enquiry,
}: CtaBannerProps) {
  return (
    <section className="container-page py-20 sm:py-24" aria-labelledby="cta-heading">
      <Reveal className="relative isolate overflow-hidden rounded-theme-lg bg-primary px-6 py-14 text-center text-primary-foreground sm:px-12 sm:py-20">
        <PlayfulDecor variant="b" className="opacity-60" />
        <CalendarHeart aria-hidden className="mx-auto size-10 opacity-80" />
        <h2 id="cta-heading" className="mx-auto mt-5 max-w-2xl text-4xl leading-tight sm:text-5xl">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-primary-foreground/85">{description}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button asChild size="lg" variant="inverse">
            <Link href={bookingHref}>Book a Photoshoot</Link>
          </Button>
          <WhatsAppEnquiryLink context={enquiry} className="text-primary-foreground" />
        </div>
      </Reveal>
    </section>
  );
}
