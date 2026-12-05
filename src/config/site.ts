export const SITE = {
  name: 'Комуналка+',
  locale: 'uk_UA',
  language: 'uk',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:5181',
  telegramUrl: (process.env.NEXT_PUBLIC_TELEGRAM_URL ?? '').trim(),
} as const;

/** Telegram deep link, or `undefined` while the bot URL is not configured. */
export function getTelegramHref(startPayload: string): string | undefined {
  if (!SITE.telegramUrl) return undefined;

  try {
    const url = new URL(SITE.telegramUrl);
    url.searchParams.set('start', startPayload);
    return url.toString();
  } catch {
    return SITE.telegramUrl;
  }
}
