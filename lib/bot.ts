export const BOT_USERNAME = "kopilka_bot";
export const TELEGRAM_HANDLE = `@${BOT_USERNAME}`;

export function botDeeplink(source: string): string {
  return `https://t.me/${BOT_USERNAME}?start=ref_${source}`;
}

export const PRIMARY_CTA_LABEL = "Открыть в Telegram";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://kopilka.chat";
