import type { ReactNode } from "react";

type Tone = "brand" | "neutral";

const styles: Record<Tone, string> = {
  brand:
    "bg-[var(--color-brand-50)] text-[var(--color-brand-800)] border-[var(--color-brand-200)]",
  neutral:
    "bg-[var(--color-background)] text-[var(--color-muted)] border-[var(--color-border)]",
};

export function Badge({
  children,
  tone = "neutral",
  className = "",
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 " +
        "text-xs font-medium tracking-tight " +
        styles[tone] +
        " " +
        className
      }
    >
      {children}
    </span>
  );
}
