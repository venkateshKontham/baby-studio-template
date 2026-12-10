import Link from "next/link";

import { StudioImage } from "@/components/media/studio-image";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { demoImage } from "@/content/images";

const steps = [
  { title: "Plan together", body: "A short consultation about your ideas, colours and dates." },
  { title: "Relaxed session", body: "Unhurried photography in a warm, baby-safe studio." },
  { title: "Careful editing", body: "Each photograph is edited by hand for a natural finish." },
  { title: "Private gallery", body: "Your finished photographs arrive in a private online gallery." },
];

export function StudioIntro({ showLink = true }: { showLink?: boolean }) {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
      <Reveal className="relative">
        <StudioImage
          fill
          image={demoImage("studio")}
          sizes="(min-width: 1024px) 45vw, 92vw"
          className="aspect-[4/3] rounded-theme-lg shadow-card"
        />
        <div className="absolute -bottom-6 left-6 hidden rounded-theme-lg border border-border bg-card px-6 py-4 shadow-card sm:block">
          <p className="font-display text-2xl">Gentle. Safe. Timeless.</p>
          <p className="text-sm text-muted-foreground">Our three promises to every family</p>
        </div>
      </Reveal>
      <Reveal delay={0.1} className="flex flex-col gap-6">
        <p className="eyebrow">Our studio</p>
        <h2 className="text-4xl leading-[1.1] sm:text-5xl">A calm space designed around your little one</h2>
        <p className="text-lg leading-relaxed text-muted-foreground">
          Baby Studio is a boutique photography studio for growing families. From the sleepy first days to
          first birthdays and family portraits, every session is planned around comfort, safety and real
          connection.
        </p>
        <ol className="grid gap-5 sm:grid-cols-2">
          {steps.map((step, i) => (
            <li key={step.title} className="flex gap-4">
              <span className="font-display text-3xl text-primary/70" aria-hidden>
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="font-medium">{step.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
        {showLink ? (
          <div>
            <Button asChild variant="outline">
              <Link href="/about">About the studio</Link>
            </Button>
          </div>
        ) : null}
      </Reveal>
    </div>
  );
}
