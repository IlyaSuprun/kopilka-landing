import { LinkButton, TelegramIcon } from "@/components/Button";
import { Badge } from "@/components/Badge";
import { botDeeplink, PRIMARY_CTA_LABEL, TELEGRAM_HANDLE } from "@/lib/bot";
import { HERO_COPY, type HeroVariant } from "@/lib/ab-test";

export function Hero({ variant }: { variant: HeroVariant }) {
  const copy = HERO_COPY[variant];

  return (
    <section
      data-hero-variant={copy.analyticsLabel}
      className="relative overflow-hidden pt-14 pb-20 sm:pt-20 sm:pb-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[var(--color-brand-50)] to-transparent"
      />
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <Badge tone="brand">Базовый учёт навсегда бесплатный</Badge>
          <h1 className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight text-[var(--color-foreground)] sm:text-5xl lg:text-[3.5rem]">
            {copy.h1}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--color-muted)] sm:text-xl">
            {copy.h2}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <LinkButton
              href={botDeeplink("landing_hero")}
              external
              size="lg"
            >
              <TelegramIcon />
              {PRIMARY_CTA_LABEL}
            </LinkButton>
            <span className="text-sm text-[var(--color-muted-soft)]">
              {TELEGRAM_HANDLE} · ~30 секунд до первой записи
            </span>
          </div>
        </div>

        <ChatPreview />
      </div>
    </section>
  );
}

function ChatPreview() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div
        className="rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-6"
        style={{ boxShadow: "var(--shadow-card)" }}
      >
        <header className="mb-4 flex items-center gap-3 border-b border-[var(--color-border)] pb-3">
          <div className="grid size-9 place-items-center rounded-full bg-[var(--color-brand-700)] text-sm font-semibold text-white">
            K
          </div>
          <div className="flex-1">
            <div className="text-sm font-semibold">Kopilka</div>
            <div className="text-xs text-[var(--color-muted-soft)]">бот</div>
          </div>
          <span className="text-xs text-[var(--color-muted-soft)]">сейчас</span>
        </header>

        <div className="space-y-3 text-sm">
          <Bubble side="right">
            обменял 100 USD на 2 400 000 VND по 24 и 500 такси
          </Bubble>

          <Bubble side="left">
            <div className="font-semibold text-[var(--color-foreground)]">
              100 USD → 2 400 000 VND
            </div>
            <div className="text-xs text-[var(--color-muted)]">
              🔄 Конвертация · курс 24 000 · 13 мая
            </div>
          </Bubble>

          <Bubble side="left">
            <div className="font-semibold text-[var(--color-foreground)]">
              500 RUB
            </div>
            <div className="text-xs text-[var(--color-muted)]">
              🚕 Транспорт · 13 мая
            </div>
          </Bubble>

          <Bubble side="right">сколько потратил на еду в мае</Bubble>

          <Bubble side="left">
            <div className="text-[var(--color-foreground)]">
              <span className="font-semibold">Еда · май</span>{" "}
              <span className="text-[var(--color-muted)]">— 4 320 RUB</span>
            </div>
          </Bubble>
        </div>
      </div>
    </div>
  );
}

function Bubble({
  side,
  children,
}: {
  side: "left" | "right";
  children: React.ReactNode;
}) {
  if (side === "right") {
    return (
      <div className="flex justify-end">
        <div className="max-w-[80%] rounded-[var(--radius-lg)] rounded-tr-sm bg-[var(--color-brand-700)] px-3.5 py-2 text-white shadow-[var(--shadow-soft)]">
          {children}
        </div>
      </div>
    );
  }
  return (
    <div className="flex justify-start">
      <div className="max-w-[85%] rounded-[var(--radius-lg)] rounded-tl-sm bg-[var(--color-background)] px-3.5 py-2 text-[var(--color-foreground)] border border-[var(--color-border)]">
        {children}
      </div>
    </div>
  );
}
