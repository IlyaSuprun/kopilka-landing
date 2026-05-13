import Link from "next/link";
import { LinkButton, TelegramIcon } from "@/components/Button";
import { botDeeplink } from "@/lib/bot";

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-[var(--color-border)] bg-[var(--color-surface)]/85 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-6 py-3.5">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid size-8 place-items-center rounded-full bg-[var(--color-brand-700)] text-sm font-semibold text-white">
            K
          </span>
          <span className="text-base font-semibold tracking-tight text-[var(--color-foreground)]">
            Kopilka
          </span>
        </Link>
        <nav
          aria-label="Главная навигация"
          className="hidden gap-6 text-sm text-[var(--color-foreground)] sm:flex"
        >
          <a href="#features" className="hover:text-[var(--color-brand-700)]">
            Возможности
          </a>
          <a href="#how" className="hover:text-[var(--color-brand-700)]">
            Как работает
          </a>
          <a href="#pricing" className="hover:text-[var(--color-brand-700)]">
            Тарифы
          </a>
          <a href="#faq" className="hover:text-[var(--color-brand-700)]">
            FAQ
          </a>
        </nav>
        <LinkButton
          href={botDeeplink("landing_header")}
          external
          size="md"
        >
          <TelegramIcon className="size-4" />
          Открыть бот
        </LinkButton>
      </div>
    </header>
  );
}
