import { Section } from "@/components/Section";
import { Card } from "@/components/Card";

const ITEMS = [
  {
    title: "Карта банка",
    body: "Видит только свою валюту. Не понимает USDT, не видит наличные, не считает обмены.",
  },
  {
    title: "Spendee, CoinKeeper, Дзен-мани",
    body: "Мульти-валюта есть, но по биржевому курсу. И это ещё одно приложение, которое нужно открыть.",
  },
  {
    title: "Excel, Notion, заметки",
    body: "Работает ровно до второго месяца. Потом 30 минут вечером — и ты всё равно не уверен, что свёл правильно.",
  },
];

export function Problem() {
  return (
    <Section
      id="problem"
      eyebrow="В чём проблема"
      title="Жизнь в нескольких валютах — а нормального учёта нет"
      intro="Доход в USDT, бытовые траты в местной валюте, иногда — рубли или евро. Стандартные инструменты ломаются на этом сценарии. Получается мысленный учёт и тревога, что деньги растворяются."
    >
      <ul className="grid gap-5 sm:grid-cols-3">
        {ITEMS.map((item) => (
          <Card as="li" key={item.title}>
            <h3 className="text-base font-semibold text-[var(--color-foreground)]">
              {item.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
              {item.body}
            </p>
          </Card>
        ))}
      </ul>

      <p className="mt-10 max-w-2xl text-base leading-relaxed text-[var(--color-foreground)]">
        Kopilka — Telegram-бот, который понимает обычные слова: «обменял 100 USD на
        2&nbsp;400&nbsp;000 VND по 24», «500 такси и 300 кофе». Любые валюты, фиат и
        крипто. Конвертации сохраняют{" "}
        <span className="font-semibold">твой реальный курс</span>, а не биржевой.
      </p>
    </Section>
  );
}
