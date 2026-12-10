import { cn } from "@/lib/utils";

interface SectionProps extends React.ComponentProps<"section"> {
  tone?: "default" | "surface";
  /** Removes vertical padding (for full-bleed children). */
  flush?: boolean;
}

/** Page band with consistent vertical rhythm. `surface` alternates the background for visual pacing. */
export function Section({ tone = "default", flush = false, className, children, ...props }: SectionProps) {
  return (
    <section
      className={cn(
        "relative",
        tone === "surface" && "bg-surface",
        !flush && "py-20 sm:py-24 lg:py-28",
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  id?: string;
  as?: "h1" | "h2";
  className?: string;
  children?: React.ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  id,
  as: Heading = "h2",
  className,
  children,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex max-w-2xl flex-col gap-4",
        align === "center" && "mx-auto items-center text-center",
        className,
      )}
    >
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <Heading id={id} className="text-4xl leading-[1.1] sm:text-5xl">
        {title}
      </Heading>
      {description ? <p className="text-lg leading-relaxed text-muted-foreground">{description}</p> : null}
      {children}
    </div>
  );
}
