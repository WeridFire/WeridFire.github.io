import { localeTag, type Locale } from '@/i18n/config';

export function formatDate(
  date: Date | string,
  lang: Locale,
  options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' },
): string {
  return new Date(date).toLocaleDateString(localeTag[lang], options);
}
