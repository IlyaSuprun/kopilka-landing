import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  eyebrow?: string;
  title?: string;
  intro?: string;
  contained?: boolean;
};

export function Section({
  id,
  children,
  className = "",
  eyebrow,
  title,
  intro,
  contained = true,
}: SectionProps) {
  return (
    <section id={id} className={`py-20 sm:py-28 ${className}`}>
      <div className={contained ? "mx-auto w-full max-w-5xl px-6" : ""}>
        {(eyebrow || title || intro) && (
          <header className="mb-12 max-w-2xl">
            {eyebrow && (
              <p className="text-sm font-medium uppercase tracking-wider text-[var(--color-brand-700)]">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--color-foreground)] sm:text-4xl">
                {title}
              </h2>
            )}
            {intro && (
              <p className="mt-4 text-lg leading-relaxed text-[var(--color-muted)]">
                {intro}
              </p>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
