import Link from 'next/link';
import ThemeToggle from '@/components/ui/ThemeToggle';
import LocaleSwitcher from '@/components/ui/LocaleSwitcher';
import { getDictionary, localePath, type Locale } from '@/i18n';

export default function SiteHeader({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);

  const links = [
    { href: '/projects', label: t.nav.projects },
    { href: '/blog', label: t.nav.blog },
    { href: '/about', label: t.nav.about },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-[var(--header-h)] w-full max-w-page items-center justify-between px-4 sm:px-6">
        <Link
          href={localePath(lang)}
          className="font-mono text-[13px] font-medium tracking-tight text-ink transition-opacity duration-150 hover:opacity-60"
        >
          filippo<span className="text-faint">.maretti</span>
        </Link>

        <nav className="flex items-center gap-1">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={localePath(lang, href)}
              className="rounded-full px-3 py-1.5 text-sm text-muted transition-colors duration-150 hover:bg-surface-2 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {label}
            </Link>
          ))}
          <span className="mx-2 h-4 w-px bg-line" aria-hidden />
          <LocaleSwitcher lang={lang} label={t.a11y.switchLanguage} />
          <ThemeToggle lightLabel={t.a11y.toLightTheme} darkLabel={t.a11y.toDarkTheme} />
        </nav>
      </div>
    </header>
  );
}
