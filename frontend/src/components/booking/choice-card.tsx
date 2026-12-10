import { cn } from "@/lib/utils";

interface ChoiceCardProps {
  name: string;
  value: string;
  checked: boolean;
  onChange: (value: string) => void;
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
  testId?: string;
}

/**
 * A native radio input styled as a selectable card. Native radios give correct
 * semantics and arrow-key navigation within the group for free.
 */
export function ChoiceCard({
  name,
  value,
  checked,
  onChange,
  disabled,
  className,
  children,
  testId,
}: ChoiceCardProps) {
  return (
    <label
      className={cn(
        "relative flex cursor-pointer rounded-theme-lg border bg-card p-5 transition-[border-color,box-shadow] has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-ring/40",
        checked ? "border-primary shadow-card" : "border-border hover:border-primary/50",
        disabled && "cursor-not-allowed opacity-45 hover:border-border",
        className,
      )}
      data-testid={testId}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        disabled={disabled}
        onChange={() => onChange(value)}
        className="sr-only"
      />
      <span
        aria-hidden
        className={cn(
          "absolute top-4 right-4 flex size-5 items-center justify-center rounded-full border-2",
          checked ? "border-primary" : "border-input",
        )}
      >
        {checked ? <span className="size-2.5 rounded-full bg-primary" /> : null}
      </span>
      <span className="w-full pr-8">{children}</span>
    </label>
  );
}
