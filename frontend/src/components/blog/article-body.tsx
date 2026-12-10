import { Lightbulb } from "lucide-react";

import type { ArticleBlock } from "@/content/types";

/** Renders structured article content. Text is rendered as text (never as HTML). */
export function ArticleBody({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className="flex flex-col gap-6 text-lg leading-relaxed">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "heading":
            return (
              <h2 key={i} className="mt-4 text-3xl">
                {block.text}
              </h2>
            );
          case "list":
            return (
              <ul
                key={i}
                className="flex list-disc flex-col gap-2 pl-6 text-foreground/85 marker:text-primary"
              >
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            );
          case "tip":
            return (
              <aside
                key={i}
                className="flex gap-4 rounded-theme-lg border border-border bg-surface p-5 text-base"
              >
                <Lightbulb aria-hidden className="mt-0.5 size-5 shrink-0 text-primary" />
                <p>
                  <strong className="font-medium">Studio tip: </strong>
                  {block.text}
                </p>
              </aside>
            );
          default:
            return (
              <p key={i} className="text-foreground/85">
                {block.text}
              </p>
            );
        }
      })}
    </div>
  );
}
