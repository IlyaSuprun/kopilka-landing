import { Section } from "@/components/Section";
import { Card } from "@/components/Card";

const FEATURES = [
  {
    title: "Любые валюты, фиат и крипто",
    body: "USD, EUR, RUB, лиры, лари, баты, рупии, динары, дирхамы, донги — и USDT с BTC как обычные деньги. Конвертации хранят твой реальный курс P2P или обменника, а не биржевой.",
    example: "обменял 500 USDT на 1 350 GEL по 2.7",
  },
  {
    title: "Голос или текст — как удобнее",
    body: "Whisper-транскрипция распознаёт обычную речь. За рулём, с пакетами из магазина или на пляже — секунда на запись.",
    example: "🎤 «пятьсот такси в аэропорт»",
  },
  {
    title: "Несколько трат одним сообщением",
    body: "Multi-transaction: пишешь так, как говоришь. Бот разбирает каждую трату отдельно и сохраняет с правильной категорией.",
    example: "500 такси, 300 кофе и 1 200 ужин",
  },
  {
    title: "Семейный учёт через групповой чат",
    body: "Добавь бота в чат с партнёром — оба пишут, оба видят балансы. Не «семейный аккаунт», а тот же бот: личный чат — личный бюджет, группа — общий.",
    example: "/balance в чате с женой",
  },
  {
    title: "Понятные отчёты обычным языком",
    body: "Спроси «сколько потратил на еду в марте» — получи ответ. Без графиков, дашбордов и перегруза.",
    example: "сколько ушло на жильё в этом году",
  },
  {
    title: "Reply-edit без кнопок-мусора",
    body: "Ошибся? Сделай Reply на запись и напиши правку. Чат не превращается в свалку inline-кнопок под каждой строчкой.",
    example: "«это была не еда, а транспорт»",
  },
];

export function Features() {
  return (
    <Section
      id="features"
      eyebrow="Что умеет"
      title="Шесть фич, на которых строится повседневный учёт"
      intro="Базовые возможности доступны всем и навсегда бесплатно. Премиум — это новые фичи поверх (бюджет с лимитами, напоминания, инсайты), а не платный доступ к существующим."
    >
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f) => (
          <Card as="li" key={f.title} className="flex h-full flex-col">
            <h3 className="text-base font-semibold tracking-tight text-[var(--color-foreground)]">
              {f.title}
            </h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--color-muted)]">
              {f.body}
            </p>
            <div className="mt-4 rounded-[var(--radius-md)] bg-[var(--color-background)] px-3 py-2 text-xs text-[var(--color-foreground)]">
              <span className="text-[var(--color-muted-soft)]">пример: </span>
              <code className="font-mono">{f.example}</code>
            </div>
          </Card>
        ))}
      </ul>
    </Section>
  );
}
