import { Section } from "@/components/Section";
import { Card } from "@/components/Card";

export function SocialProof() {
  return (
    <Section
      id="reviews"
      eyebrow="Что говорят"
      title="Пока — голос автора"
      intro="Бот в early access, пользователей меньше пятидесяти. Отзывы здесь появятся после первых интервью — без выдуманных цитат."
    >
      <Card className="max-w-2xl">
        <blockquote className="text-lg leading-relaxed text-[var(--color-foreground)]">
          «У меня чат с женой по расходам — это удобно. Магия в том, что не надо
          ничего скачивать, устанавливать, учиться. Нажал старт и веду свои любые
          траты».
        </blockquote>
        <footer className="mt-5 text-sm text-[var(--color-muted)]">
          — автор Kopilka, ранний пользователь
        </footer>
      </Card>

      <p className="mt-8 max-w-2xl text-sm text-[var(--color-muted-soft)]">
        Реальные цитаты пользователей появятся здесь после первых 50 регистраций.
        До этого момента — никаких placeholder-«Иванов И.» с stock-фото.
      </p>
    </Section>
  );
}
