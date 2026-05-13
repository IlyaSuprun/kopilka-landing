import { cookies } from "next/headers";

export type HeroVariant = "baseline" | "no_excel";

const COOKIE_NAME = "kopilka_hero_variant";

export async function getHeroVariant(): Promise<HeroVariant> {
  const jar = await cookies();
  const existing = jar.get(COOKIE_NAME)?.value;
  if (existing === "baseline" || existing === "no_excel") {
    return existing;
  }
  return "baseline";
}

export const HERO_COPY: Record<
  HeroVariant,
  { h1: string; h2: string; analyticsLabel: string }
> = {
  baseline: {
    h1: "Учёт финансов в Telegram — для тех, чья жизнь не помещается в один кошелёк",
    h2: "Любые валюты, фиат и крипто. Голосом или текстом. Без приложений и обучения.",
    analyticsLabel: "hero_variant_baseline",
  },
  no_excel: {
    h1: "Никакого Excel-вечера в конце месяца",
    h2: "Учёт расходов в любых валютах прямо в Telegram. Пишешь голосом — записывает мгновенно.",
    analyticsLabel: "hero_variant_no_excel",
  },
};
