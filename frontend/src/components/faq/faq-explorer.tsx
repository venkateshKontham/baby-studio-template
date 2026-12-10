"use client";

import { useId, useMemo, useState } from "react";
import { Search } from "lucide-react";

import { EmptyState } from "@/components/feedback/feedback";
import { Input } from "@/components/ui/input";
import { FAQ_TOPICS, type FaqItem, type FaqTopic } from "@/content/types";
import { cn } from "@/lib/utils";

import { FaqAccordion } from "./faq-accordion";

/** Searchable, topic-filtered FAQ. */
export function FaqExplorer({ items }: { items: FaqItem[] }) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<FaqTopic | "All">("All");
  const searchId = useId();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (item) =>
        (topic === "All" || item.topic === topic) &&
        (!q || item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q)),
    );
  }, [items, query, topic]);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <label htmlFor={searchId} className="sr-only">
          Search questions
        </label>
        <div className="relative">
          <Search
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            id={searchId}
            type="search"
            placeholder="Search questions, e.g. safety, delivery, deposit"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-12"
            data-testid="faq-search"
          />
        </div>
        <div role="group" aria-label="Filter by topic" className="flex flex-wrap gap-2">
          {(["All", ...FAQ_TOPICS] as const).map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={topic === t}
              onClick={() => setTopic(t)}
              className={cn(
                "h-10 rounded-pill border px-4 text-sm transition-colors",
                topic === t
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card hover:border-primary/50",
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {results.length} questions found
      </p>
      {results.length ? (
        <FaqAccordion items={results} />
      ) : (
        <EmptyState
          title="No matching questions"
          description="Try a different word, or contact the studio and we'll be happy to help."
        />
      )}
    </div>
  );
}
