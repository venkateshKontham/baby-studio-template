export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only z-50 rounded-theme bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
    >
      Skip to main content
    </a>
  );
}
