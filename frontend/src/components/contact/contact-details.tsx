import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { SetupNotice } from "@/components/feedback/setup-notice";
import { SocialLinks } from "@/components/layout/social-links";
import { WhatsAppEnquiryLink } from "@/components/whatsapp/whatsapp-button";
import { contactConfig } from "@/config/site";

/** Studio contact information, entirely from configuration; missing values show a setup notice. */
export function ContactDetails({ showSocial = true }: { showSocial?: boolean }) {
  const items = [
    {
      icon: Mail,
      label: "Email",
      value: contactConfig.email,
      href: contactConfig.email ? `mailto:${contactConfig.email}` : null,
      env: "NEXT_PUBLIC_STUDIO_EMAIL",
    },
    {
      icon: Phone,
      label: "Phone",
      value: contactConfig.phone,
      href: contactConfig.phone ? `tel:${contactConfig.phone.replace(/[^\d+]/g, "")}` : null,
      env: "NEXT_PUBLIC_STUDIO_PHONE",
    },
    {
      icon: MapPin,
      label: "Studio address",
      value: contactConfig.address,
      href: null,
      env: "NEXT_PUBLIC_STUDIO_ADDRESS",
    },
    {
      icon: Clock,
      label: "Opening hours",
      value: contactConfig.hours,
      href: null,
      env: "NEXT_PUBLIC_STUDIO_HOURS",
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <dl className="flex flex-col gap-5">
        {items.map((item) => (
          // dt/dd must be direct children of the group <div>, so the icon sits inside <dt>.
          <div key={item.label} className="relative flex min-h-11 flex-col gap-1 pl-15">
            <dt className="text-sm text-muted-foreground">
              <span className="absolute top-0 left-0 flex size-11 items-center justify-center rounded-pill bg-secondary text-secondary-foreground">
                <item.icon aria-hidden className="size-5" />
              </span>
              {item.label}
            </dt>
            <dd className="break-words">
              {item.value ? (
                item.href ? (
                  <a href={item.href} className="underline-offset-4 hover:text-primary hover:underline">
                    {item.value}
                  </a>
                ) : (
                  item.value
                )
              ) : (
                <SetupNotice title={`${item.label} not configured`} envVar={item.env} />
              )}
            </dd>
          </div>
        ))}
      </dl>
      {contactConfig.whatsappNumber ? (
        <WhatsAppEnquiryLink context={{ page: "Contact" }}>Chat with us on WhatsApp</WhatsAppEnquiryLink>
      ) : (
        <SetupNotice title="WhatsApp enquiries are not set up yet" envVar="NEXT_PUBLIC_WHATSAPP_NUMBER">
          The floating chat button appears automatically once a number is configured.
        </SetupNotice>
      )}
      {showSocial ? <SocialLinks /> : null}
    </div>
  );
}
