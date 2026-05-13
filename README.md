# Kopilka — landing page

Маркетинговая посадочная страница для [@kopilka_bot](https://t.me/kopilka_bot) — Telegram-бота для учёта финансов экспатов.

**Production:** https://kopilka.chat (после подключения домена в Vercel)

## Стек

- Next.js 16 App Router + React 19
- TypeScript strict
- Tailwind CSS v4 (CSS-first config через `@theme`)
- Inter (next/font/google, subsets: latin + cyrillic)
- Vercel + Cloudflare DNS

## Структура

```
app/
  layout.tsx            — root layout, metadata, schema.org
  page.tsx              — главная (склейка секций + A/B hero)
  globals.css           — design tokens
  sitemap.ts            — /sitemap.xml
  robots.ts             — /robots.txt
  icon.tsx              — favicon 64×64
  apple-icon.tsx        — 180×180
  opengraph-image.tsx   — /opengraph-image (1200×630)
  not-found.tsx         — кастомная 404

components/
  Button.tsx · Card.tsx · Section.tsx · Badge.tsx
  sections/
    Header · Hero · Problem · Features · HowItWorks
    SocialProof · Pricing · FAQ · FinalCTA · Footer

lib/
  bot.ts                — константы (бот-username, deeplinks, SITE_URL)
  ab-test.ts            — A/B hero (читает cookie из proxy)

proxy.ts                — выставляет cookie A/B-варианта (50/50)
```

## Локальный запуск

```bash
npm install
npm run dev
```

http://localhost:3000

## A/B-тест hero

Два варианта заголовка: `baseline` и `no_excel`. Cookie `kopilka_hero_variant` (1 год) задаётся proxy при первом запросе. Атрибут `data-hero-variant` на `<section>` помогает аналитике различить варианты в DOM.

Источник копи — [`docs/business/key-messages.md`](https://github.com/IlyaSuprun/finbot-docs/blob/main/docs/business/key-messages.md) §B (5 hero-вариантов).

## Деплой

Push в `main` → Vercel auto-deploy. Превью-деплои для каждого PR.

## Чек-лист запуска

`docs/business/landing-checklist.md` в основном репо `finbot-docs`.
