import { Section } from "@/components/Section";

const STEPS = [
  {
    num: "1",
    title: "Написал",
    body: "«500 такси» или голосом. В любой из 162+ валют, включая USDT и BTC. Команды учить не нужно.",
  },
  {
    num: "2",
    title: "Распознали",
    body: "LLM понимает обычные слова и multi-transaction. Карточка с суммой и категорией — уже подтверждение записи.",
  },
  {
    num: "3",
    title: "Видишь",
    body: "Баланс, статистика, отчёты обычным языком. Экспорт в CSV в любой момент — данные у тебя.",
  },
];

export function HowItWorks() {
  return (
    <Section
      id="how"
      eyebrow="Как работает"
      title="Три шага и ноль обучения"
      intro="От установки Telegram (если ещё нет) до первой записанной траты — обычно укладываются в полминуты."
    >
      <ol className="grid gap-6 sm:grid-cols-3">
        {STEPS.map((step) => (
          <li
            key={step.num}
            className="relative rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6"
          >
            <div className="text-5xl font-semibold text-[var(--color-brand-700)] leading-none">
              {step.num}
            </div>
            <h3 className="mt-4 text-lg font-semibold text-[var(--color-foreground)]">
              {step.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
              {step.body}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
