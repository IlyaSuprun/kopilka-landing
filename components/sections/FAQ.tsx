import Script from "next/script";
import { Section } from "@/components/Section";

const FAQ_ITEMS = [
  {
    q: "Это правда бесплатно?",
    a: "Да. Базовый учёт — навсегда бесплатный, и рекламы не будет. Премиум, когда запустим, — это новые фичи поверх (бюджет с лимитами, напоминания, инсайты), а не платный доступ к существующим функциям.",
  },
  {
    q: "Telegram-бот — это безопасно для финансов?",
    a: "Данные хранятся в защищённой базе на наших серверах, как у любого приложения, а не в самом чате. Доступ — только у тебя. Экспорт в CSV всегда доступен по команде /export — заберёшь данные в любой момент.",
  },
  {
    q: "Поддерживает ли крипто?",
    a: "Да. USDT, BTC и другие тикеры считаются как обычные валюты расходов и доходов. Конвертации сохраняют твой реальный P2P-курс, а не биржевой. Кошельки бот не видит — данные ты вводишь сам.",
  },
  {
    q: "Работает ли в моей стране?",
    a: "Везде, где работает Telegram. Главная аудитория — экспаты в Турции, Грузии, Сербии, Вьетнаме, Бали, Таиланде и ОАЭ, но бот не привязан к гео — просто Telegram-аккаунт.",
  },
  {
    q: "Можно ли вести семейный бюджет?",
    a: "Добавь бота в групповой чат с партнёром — оба пишете траты, оба видите балансы. Личный и общий бюджет не смешиваются: бот понимает, в каком чате ты пишешь.",
  },
  {
    q: "Чем Kopilka отличается от Cointry и Spendee?",
    a: "Cointry — Telegram-бот с Mini-App и командами; Kopilka общается обычным языком, без команд для базовых операций, и поддерживает крипто как обычную валюту. Spendee — это мобильное приложение с биржевым курсом; Kopilka работает в Telegram, который у тебя и так открыт, и сохраняет твой реальный курс обмена.",
  },
  {
    q: "Как удалить или поправить ошибочную запись?",
    a: "Сделай Reply на сообщение бота и напиши, что не так: «удали», «это была не еда, а транспорт», «сумма 600». Бот перезапишет. Никаких inline-кнопок под каждой записью — чат остаётся чистым.",
  },
  {
    q: "Что если бота вдруг забанят?",
    a: "Данные хранятся в нашей базе, не в чате Telegram. Бот работает на собственной инфраструктуре. Экспорт в CSV доступен в любой момент — всё, что в боте, ты можешь забрать к себе.",
  },
];

export function FAQ() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <Section
      id="faq"
      eyebrow="FAQ"
      title="Часто задаваемые вопросы"
    >
      <Script
        id="schema-faq"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <ul className="divide-y divide-[var(--color-border)] rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)]">
        {FAQ_ITEMS.map((item) => (
          <li key={item.q}>
            <details className="group p-5 sm:p-6">
              <summary className="flex items-center justify-between gap-4">
                <h3 className="text-base font-semibold text-[var(--color-foreground)]">
                  {item.q}
                </h3>
                <span
                  aria-hidden="true"
                  className="grid size-7 shrink-0 place-items-center rounded-full border border-[var(--color-border-strong)] text-[var(--color-muted)] transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                {item.a}
              </p>
            </details>
          </li>
        ))}
      </ul>
    </Section>
  );
}
