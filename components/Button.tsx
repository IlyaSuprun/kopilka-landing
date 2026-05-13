import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-medium tracking-tight " +
  "transition-colors duration-150 select-none whitespace-nowrap " +
  "disabled:opacity-50 disabled:cursor-not-allowed";

const variants: Record<Variant, string> = {
  primary:
    "bg-[var(--color-telegram)] text-white hover:bg-[var(--color-telegram-hover)] " +
    "shadow-[var(--shadow-soft)]",
  secondary:
    "bg-[var(--color-surface)] text-[var(--color-foreground)] " +
    "border border-[var(--color-border-strong)] hover:border-[var(--color-foreground)] " +
    "hover:bg-[var(--color-background)]",
  ghost:
    "text-[var(--color-foreground)] hover:bg-[var(--color-brand-50)]",
};

const sizes: Record<Size, string> = {
  md: "h-10 px-5 text-sm rounded-[var(--radius-md)]",
  lg: "h-12 px-7 text-base rounded-[var(--radius-md)]",
};

type LinkButtonProps = {
  variant?: Variant;
  size?: Size;
  href: string;
  children: ReactNode;
  className?: string;
  prefetch?: boolean;
  external?: boolean;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children" | "prefetch">;

export function LinkButton({
  variant = "primary",
  size = "lg",
  href,
  className = "",
  children,
  external,
  ...rest
}: LinkButtonProps) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`.trim();
  if (external) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}

export function TelegramIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="currentColor"
    >
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0Zm5.564 8.16-1.86 8.768c-.14.622-.51.776-1.034.483l-2.857-2.107-1.378 1.327c-.153.152-.281.281-.575.281l.205-2.913 5.302-4.79c.23-.205-.05-.32-.357-.114l-6.553 4.127-2.824-.882c-.614-.193-.625-.614.128-.91l11.04-4.258c.512-.193.96.115.793.988Z" />
    </svg>
  );
}
