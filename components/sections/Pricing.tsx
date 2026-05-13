import { Section } from "@/components/Section";
import { Card } from "@/components/Card";
import { LinkButton, TelegramIcon } from "@/components/Button";
import { Badge } from "@/components/Badge";
import { botDeeplink, PRIMARY_CTA_LABEL } from "@/lib/bot";

const FREE_FEATURES = [
  "Запись трат и доходов текстом и голосом",
  "Любые валюты — фиат и крипто",
  "Конвертации с твоим реальным курсом",
  "Multi-transaction в одном сообщении",
  "Reply-edit и удаление",
  "Группы для семейного учёта",
  "Базовые отчёты обычным языком",
  "Экспорт всех данных в CSV",
];

const PREMIUM_FEATURES = [
  "Бюджет с лимитами по категориям и уведомлениями",
  "Напоминания о регулярных платежах",
  "Расширенная аналитика — тренды и аномалии",
];

export function Pricing() {
  return (
    <Section
      id="pricing"
      eyebrow="Тарифы"
      title="Базовый учёт навсегда бесплатный"
      intro="Премиум — это новые фичи поверх (бюджет, напоминания, инсайты), а не платный доступ к существующим. И никакой рекламы — это правило, а не маркетинг."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="flex flex-col">
          <header>
            <div className="text-sm font-medium uppercase tracking-wider text-[var(--color-muted)]">
              Free
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-4xl font-semibold tracking-tight">
                $0
              </span>
              <span className="text-[var(--color-muted)]">/ навсегда</span>
            </div>
            <p className="mt-3 text-sm text-[var(--color-muted)]">
              Всё, что нужно для повседневного учёта в нескольких валютах.
            </p>
          </header>

          <ul className="mt-6 flex-1 space-y-2 text-sm">
            {FREE_FEATURES.map((f) => (
              <li key={f} className="flex gap-2">
                <Check />
                <span className="text-[var(--color-foreground)]">{f}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7">
            <LinkButton
              href={botDeeplink("landing_pricing_free")}
              external
              size="lg"
              className="w-full"
            >
              <TelegramIcon />
              {PRIMARY_CTA_LABEL}
            </LinkButton>
          </div>
        </Card>

        <Card className="flex flex-col border-[var(--color-brand-700)] bg-[linear-gradient(180deg,var(--color-brand-50)_0%,var(--color-surface)_50%)]">
          <header>
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium uppercase tracking-wider text-[var(--color-brand-700)]">
                Premium
              </div>
              <Badge tone="brand">Скоро запуск</Badge>
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-4xl font-semibold tracking-tight">
                $2
              </span>
              <span className="text-[var(--color-muted)]">/ мес</span>
              <span className="ml-2 text-sm text-[var(--color-muted-soft)]">
                или 199 ₽
              </span>
            </div>
            <p className="mt-2 text-sm text-[var(--color-muted)]">
              $20 / год — экономия 17%. $30 — навсегда, single payment.
            </p>
          </header>

          <ul className="mt-6 flex-1 space-y-2 text-sm">
            {PREMIUM_FEATURES.map((f) => (
              <li key={f} className="flex gap-2">
                <Check tone="brand" />
                <span className="text-[var(--color-foreground)]">{f}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7">
            <LinkButton
              href={botDeeplink("landing_pricing_premium_waitlist")}
              external
              size="lg"
              variant="secondary"
              className="w-full"
            >
              Запиши меня в waitlist
            </LinkButton>
            <p className="mt-3 text-xs text-[var(--color-muted-soft)]">
              Открой бот и напиши «жду премиум» — пришлю, когда запустим.
            </p>
          </div>
        </Card>
      </div>
    </Section>
  );
}

function Check({ tone = "neutral" }: { tone?: "neutral" | "brand" }) {
  const color =
    tone === "brand" ? "text-[var(--color-brand-700)]" : "text-[var(--color-muted)]";
  return (
    <svg
      className={`mt-0.5 size-4 shrink-0 ${color}`}
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M16.704 5.296a1 1 0 0 1 0 1.408l-7.998 7.998a1 1 0 0 1-1.413 0L3.296 10.7a1 1 0 1 1 1.413-1.408l3.29 3.293 7.29-7.29a1 1 0 0 1 1.415 0Z"
        clipRule="evenodd"
      />
    </svg>
  );
}
