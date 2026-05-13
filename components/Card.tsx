import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "li";
};

export function Card({ children, className = "", as = "div" }: CardProps) {
  const Component = as;
  return (
    <Component
      className={
        "rounded-[var(--radius-lg)] border border-[var(--color-border)] " +
        "bg-[var(--color-surface)] p-6 sm:p-7 " +
        "shadow-[var(--shadow-soft)] " +
        className
      }
    >
      {children}
    </Component>
  );
}
