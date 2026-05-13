import Link from "next/link";
import { LinkButton, TelegramIcon } from "@/components/Button";
import { botDeeplink, PRIMARY_CTA_LABEL } from "@/lib/bot";

export const metadata = {
  title: "Страница не найдена",
  description: "Такой страницы у нас нет. Возвращайся на главную или открой бота.",
};

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center justify-center px-6 py-24">
      <div className="max-w-lg text-center">
        <p className="text-sm font-medium uppercase tracking-wider text-[var(--color-brand-700)]">
          404
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">
          Страница не найдена
        </h1>
        <p className="mt-4 text-[var(--color-muted)]">
          Возможно, ты перешёл по устаревшей ссылке. На главной — всё, что есть.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <LinkButton href="/" variant="secondary" size="lg">
            ← На главную
          </LinkButton>
          <LinkButton href={botDeeplink("landing_404")} external size="lg">
            <TelegramIcon />
            {PRIMARY_CTA_LABEL}
          </LinkButton>
        </div>
        <p className="mt-8 text-xs text-[var(--color-muted-soft)]">
          Если ты искал что-то конкретное —{" "}
          <Link href="/#faq" className="underline">
            посмотри FAQ
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
