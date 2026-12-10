import { TriangleAlert } from "lucide-react";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";

export interface LegalSection {
  heading: string;
  paragraphs?: string[];
  items?: string[];
}

/** Shared layout for policy pages. Content is a template and must be reviewed by a qualified professional. */
export function LegalPage({
  title,
  path,
  updated,
  intro,
  sections,
}: {
  title: string;
  path: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <article className="container-page flex flex-col gap-10 pt-12 pb-24 sm:pt-16">
      <Breadcrumbs items={[{ name: title, path }]} />
      <header className="flex max-w-3xl flex-col gap-4">
        <h1 className="text-4xl sm:text-5xl">{title}</h1>
        <p className="text-sm text-muted-foreground">Template last updated {updated}</p>
        <p
          className="flex items-start gap-3 rounded-theme border border-dashed border-foreground/30 p-4 text-sm"
          data-testid="legal-template-note"
        >
          <TriangleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
          This is template text, not legal advice. Have it reviewed by a qualified professional and completed
          with the studio&apos;s real business details before publishing.
        </p>
      </header>
      <div className="prose-studio max-w-3xl">
        <p>{intro}</p>
        {sections.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            {s.paragraphs?.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {s.items ? (
              <ul>
                {s.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
      </div>
    </article>
  );
}
