import Link from "next/link";

import { contactConfig, footerNav, siteConfig } from "@/config/site";

import { Logo } from "./logo";
import { SocialLinks } from "./social-links";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border bg-surface" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.3fr_2fr]">
        <div className="flex max-w-sm flex-col gap-5">
          <Logo />
          <p className="text-sm leading-relaxed text-muted-foreground">{siteConfig.description}</p>
          <SocialLinks />
          {contactConfig.email ? (
            <a href={`mailto:${contactConfig.email}`} className="text-sm underline-offset-4 hover:underline">
              {contactConfig.email}
            </a>
          ) : null}
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {footerNav.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <p className="eyebrow">{group.title}</p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-foreground/80 transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {siteConfig.name}. {siteConfig.tagline}
          </p>
          <p data-testid="demo-notice">{siteConfig.demoNotice}</p>
        </div>
      </div>
    </footer>
  );
}
