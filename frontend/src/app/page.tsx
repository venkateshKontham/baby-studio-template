import { ThemeSwitcher } from "@/components/theme/theme-switcher";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { THEME_IDS, THEMES } from "@/themes/themes";

/**
 * Phase 1 placeholder home page: verifies fonts, theme tokens and shadcn primitives.
 * Replaced by the full marketing home page in Phase 2.
 */
export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-5xl flex-col gap-12 px-6 py-16">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <span className="font-display text-2xl font-semibold tracking-wide">{siteConfig.name}</span>
        <ThemeSwitcher />
      </header>

      <section className="flex flex-col items-start gap-6">
        <h1 className="text-5xl leading-tight font-semibold sm:text-6xl">{siteConfig.tagline}</h1>
        <p className="max-w-2xl text-lg text-muted-foreground">{siteConfig.description}</p>
        <div className="flex flex-wrap gap-3">
          <Button size="lg">Book a Session</Button>
          <Button size="lg" variant="outline">
            View Gallery
          </Button>
        </div>
      </section>

      <section aria-labelledby="themes-heading" className="flex flex-col gap-4">
        <h2 id="themes-heading" className="text-3xl font-semibold">
          Available themes
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {THEME_IDS.map((id) => (
            <li key={id} className="rounded-[var(--radius)] border bg-card p-5 text-card-foreground">
              <div className="mb-3 flex gap-2" aria-hidden>
                {THEMES[id].swatches.map((color) => (
                  <span
                    key={color}
                    className="size-6 rounded-full border"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
              <p className="font-display text-xl font-semibold">{THEMES[id].label}</p>
              <p className="text-sm text-muted-foreground">{THEMES[id].description}</p>
            </li>
          ))}
        </ul>
      </section>

      <footer className="mt-auto text-sm text-muted-foreground">
        Phase 1 foundation build. Content shown is demo content.
      </footer>
    </main>
  );
}
