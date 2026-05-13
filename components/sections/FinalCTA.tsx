import { LinkButton, TelegramIcon } from "@/components/Button";
import { botDeeplink, PRIMARY_CTA_LABEL, TELEGRAM_HANDLE } from "@/lib/bot";

export function FinalCTA() {
  return (
    <section
      id="start"
      className="relative overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-brand-900)] py-20 text-white sm:py-28"
    >
      <div className="mx-auto max-w-3xl px-6 text-center">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Открой и попробуй — первая трата за полминуты
        </h2>
        <p className="mt-5 text-lg text-[var(--color-brand-100)]">
          Без скачивания, без регистрации, без формы. Просто напиши «500 такси» —
          и увидишь, как это работает.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <LinkButton
            href={botDeeplink("landing_final")}
            external
            size="lg"
            className="!bg-white !text-[var(--color-brand-900)] hover:!bg-[var(--color-brand-50)]"
          >
            <TelegramIcon />
            {PRIMARY_CTA_LABEL}
          </LinkButton>
          <span className="text-sm text-[var(--color-brand-100)]">
            {TELEGRAM_HANDLE}
          </span>
        </div>
      </div>
    </section>
  );
}
