import { defaultLocale, isLocale, locales, localeTag, type Locale } from './config';
import { it, type Dictionary } from './dictionaries/it';
import { en } from './dictionaries/en';

export { locales, defaultLocale, localeTag, localeName, isLocale, type Locale } from './config';
export type { Dictionary };

const dictionaries: Record<Locale, Dictionary> = { it, en };

/**
 * I parametri di route sono tipizzati `string` da Next: questo è il punto in cui
 * il segmento [lang] diventa un `Locale`.
 */
export function toLocale(value: string): Locale {
  return isLocale(value) ? value : defaultLocale;
}

/**
 * Lookup sincrono: il sito è un export statico e i due dizionari pesano pochi KB,
 * quindi non serve il carico dinamico e le pagine restano Server Component semplici.
 */
export function getDictionary(lang: Locale): Dictionary {
  return dictionaries[lang];
}

/** Prefissa un percorso interno con la lingua: localePath('it', '/blog') → '/it/blog'. */
export function localePath(lang: Locale, path = '/'): string {
  return path === '/' ? `/${lang}` : `/${lang}${path}`;
}

/**
 * `canonical` + `hreflang` per una pagina, dato il suo percorso senza prefisso
 * di lingua. Va passato in ogni `generateMetadata`, altrimenti la pagina eredita
 * gli alternate del layout e dichiarerebbe URL sbagliati.
 */
export function alternates(lang: Locale, path = '/') {
  return {
    canonical: localePath(lang, path),
    languages: Object.fromEntries(locales.map((l) => [localeTag[l], localePath(l, path)])),
  };
}

/** Sostituisce i segnaposto `{chiave}` di una stringa del dizionario. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

/** Sceglie la forma singolare o plurale e vi inserisce `{n}`. */
export function plural(n: number, forms: { one: string; other: string }): string {
  return fill(n === 1 ? forms.one : forms.other, { n });
}
