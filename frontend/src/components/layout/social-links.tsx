import { socialIcons } from "@/components/icons/brand-icons";
import { contactConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * Social profile links from configuration (NEXT_PUBLIC_*_URL). Nothing is
 * invented: when none are configured, a short setup note is shown instead.
 */
export function SocialLinks({
  className,
  showSetupHint = true,
}: {
  className?: string;
  showSetupHint?: boolean;
}) {
  if (contactConfig.social.length === 0) {
    return showSetupHint ? (
      <p className={cn("text-sm text-muted-foreground", className)} data-testid="social-setup-note">
        Social profiles will appear here once configured.
      </p>
    ) : null;
  }

  return (
    <ul className={cn("flex items-center gap-2", className)} aria-label="Social media">
      {contactConfig.social.map((link) => {
        const Icon = socialIcons[link.platform];
        return (
          <li key={link.platform}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex size-11 items-center justify-center rounded-pill border border-border text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <Icon className="size-5" />
              <span className="sr-only">{link.label} (opens in a new tab)</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
