import { WhatsAppIcon } from "@/components/icons/brand-icons";
import { contactConfig } from "@/config/site";
import { buildEnquiryMessage, buildWhatsAppUrl, type EnquiryContext } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

/**
 * Floating WhatsApp enquiry button. Renders nothing unless
 * NEXT_PUBLIC_WHATSAPP_NUMBER holds a valid international number.
 */
export function WhatsAppFloatingButton() {
  const number = contactConfig.whatsappNumber;
  if (!number) return null;

  return (
    <a
      href={buildWhatsAppUrl(number, buildEnquiryMessage({ page: "Website" }))}
      target="_blank"
      rel="noopener noreferrer"
      data-testid="whatsapp-floating"
      className="group fixed right-5 bottom-5 z-30 flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-lg shadow-black/20 transition-transform duration-300 hover:scale-105 focus-visible:ring-4 focus-visible:ring-[#25D366]/40 motion-reduce:transition-none sm:right-7 sm:bottom-7"
    >
      <WhatsAppIcon className="size-7" />
      <span className="max-w-0 overflow-hidden text-sm font-medium whitespace-nowrap transition-[max-width] duration-300 group-hover:max-w-40 group-focus-visible:max-w-40">
        Chat on WhatsApp
      </span>
      <span className="sr-only">(opens WhatsApp in a new tab)</span>
    </a>
  );
}

/** Inline WhatsApp action for a specific context (package, category). Hidden when not configured. */
export function WhatsAppEnquiryLink({
  context,
  className,
  children = "Ask on WhatsApp",
}: {
  context?: EnquiryContext;
  className?: string;
  children?: React.ReactNode;
}) {
  const number = contactConfig.whatsappNumber;
  if (!number) return null;
  return (
    <a
      href={buildWhatsAppUrl(number, buildEnquiryMessage(context))}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline",
        className,
      )}
    >
      <WhatsAppIcon className="size-4" />
      {children}
      <span className="sr-only">(opens WhatsApp in a new tab)</span>
    </a>
  );
}
