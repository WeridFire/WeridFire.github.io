'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/cn';
import { locales, localeName, type Locale } from '@/i18n/config';

/** Sostituisce il primo segmento del percorso, così il cambio lingua resta sulla stessa pagina. */
function swapLocale(pathname: string, lang: Locale): string {
  const segments = pathname.split('/');
  segments[1] = lang;
  return segments.join('/');
}

export default function LocaleSwitcher({ lang, label }: { lang: Locale; label: string }) {
  const pathname = usePathname();

  return (
    <div
      role="group"
      aria-label={label}
      className="flex items-center gap-0.5 rounded-full border border-line bg-surface px-1 py-0.5"
    >
      {locales.map((locale) => {
        const isActive = locale === lang;
        return (
          <Link
            key={locale}
            href={swapLocale(pathname, locale)}
            hrefLang={locale}
            aria-label={localeName[locale]}
            aria-current={isActive ? 'true' : undefined}
            className={cn(
              'rounded-full px-1.5 py-0.5 font-mono text-[11px] uppercase transition-colors duration-150',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
              isActive ? 'bg-surface-2 text-ink' : 'text-faint hover:text-muted',
            )}
          >
            {locale}
          </Link>
        );
      })}
    </div>
  );
}
