import { HeartHandshake, Leaf, Lock, ShieldCheck, Sparkles, Thermometer } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Safety-first posing",
    body: "Every newborn pose is supported, and composites are used whenever a pose needs them.",
  },
  {
    icon: Thermometer,
    title: "Warm, calm studio",
    body: "A heated, quiet space with white noise, designed around tiny humans.",
  },
  {
    icon: HeartHandshake,
    title: "Baby-led pace",
    body: "Feeds, cuddles and breaks whenever needed. Sessions never feel rushed.",
  },
  {
    icon: Leaf,
    title: "Natural, timeless edits",
    body: "Soft, true-to-life colour that will still feel beautiful in twenty years.",
  },
  {
    icon: Lock,
    title: "Private by default",
    body: "Galleries are private. Nothing is shared publicly without written parental consent.",
  },
  {
    icon: Sparkles,
    title: "Sanitised props",
    body: "Wraps are washed and props sanitised after every single session.",
  },
];

export function WhyChoose() {
  return (
    <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {reasons.map((reason, i) => (
        <Reveal as="li" key={reason.title} delay={(i % 3) * 0.08} className="flex flex-col gap-4">
          <span className="flex size-12 items-center justify-center rounded-pill bg-secondary text-secondary-foreground">
            <reason.icon aria-hidden className="size-5" />
          </span>
          <h3 className="text-2xl">{reason.title}</h3>
          <p className="leading-relaxed text-muted-foreground">{reason.body}</p>
        </Reveal>
      ))}
    </ul>
  );
}
