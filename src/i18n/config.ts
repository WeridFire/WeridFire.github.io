export const locales = ['it', 'en'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'it';

/** BCP 47 tag usato da Intl e dall'attributo lang di <html>. */
export const localeTag: Record<Locale, string> = { it: 'it-IT', en: 'en-US' };

/** Nome della lingua nella lingua stessa, per il selettore. */
export const localeName: Record<Locale, string> = { it: 'Italiano', en: 'English' };

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
