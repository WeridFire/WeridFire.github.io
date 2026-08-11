import { fill, getDictionary, localeName, type Locale } from '@/i18n';

/** Avviso mostrato quando l'articolo non è ancora tradotto nella lingua richiesta. */
export default function FallbackNotice({ lang, from }: { lang: Locale; from: Locale }) {
  const t = getDictionary(lang);

  return (
    <p
      lang={lang}
      className="mb-8 rounded-inner border border-line bg-surface-2 px-4 py-3 text-sm text-muted"
    >
      {fill(t.fallback.notice, { language: localeName[from] })}
    </p>
  );
}
