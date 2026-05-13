import Link from "next/link";
import { TELEGRAM_HANDLE, botDeeplink } from "@/lib/bot";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="mx-auto grid w-full max-w-5xl gap-10 px-6 py-14 sm:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid size-7 place-items-center rounded-full bg-[var(--color-brand-700)] text-xs font-semibold text-white">
              K
            </span>
            <span className="text-base font-semibold tracking-tight text-[var(--color-foreground)]">
              Kopilka
            </span>
          </div>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-[var(--color-muted)]">
            Учёт финансов в Telegram — для тех, чья жизнь не помещается в один
            кошелёк.
          </p>
        </div>

        <nav aria-label="Разделы лендинга" className="text-sm">
          <h3 className="text-xs font-medium uppercase tracking-wider text-[var(--color-muted-soft)]">
            Лендинг
          </h3>
          <ul className="mt-3 space-y-2">
            <li>
              <Link
                href="#problem"
                className="text-[var(--color-foreground)] hover:text-[var(--color-brand-700)]"
              >
                В чём проблема
              </Link>
            </li>
            <li>
              <Link
                href="#features"
                className="text-[var(--color-foreground)] hover:text-[var(--color-brand-700)]"
              >
                Что умеет
              </Link>
            </li>
            <li>
              <Link
                href="#how"
                className="text-[var(--color-foreground)] hover:text-[var(--color-brand-700)]"
              >
                Как работает
              </Link>
            </li>
            <li>
              <Link
                href="#pricing"
                className="text-[var(--color-foreground)] hover:text-[var(--color-brand-700)]"
              >
                Тарифы
              </Link>
            </li>
            <li>
              <Link
                href="#faq"
                className="text-[var(--color-foreground)] hover:text-[var(--color-brand-700)]"
              >
                FAQ
              </Link>
            </li>
          </ul>
        </nav>

        <div className="text-sm">
          <h3 className="text-xs font-medium uppercase tracking-wider text-[var(--color-muted-soft)]">
            Контакт
          </h3>
          <ul className="mt-3 space-y-2">
            <li>
              <a
                href={botDeeplink("landing_footer")}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-foreground)] hover:text-[var(--color-brand-700)]"
              >
                {TELEGRAM_HANDLE}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[var(--color-border)] bg-[var(--color-background)]">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-start justify-between gap-3 px-6 py-5 text-xs text-[var(--color-muted-soft)] sm:flex-row sm:items-center">
          <span>© {year} Kopilka. Учёт финансов экспата в Telegram.</span>
          <span>Сделано с уважением к деньгам и приватности.</span>
        </div>
      </div>
    </footer>
  );
}
