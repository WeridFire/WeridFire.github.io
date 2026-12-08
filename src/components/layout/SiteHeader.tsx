'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ThemeToggle from '@/components/ui/ThemeToggle';
import LocaleSwitcher from '@/components/ui/LocaleSwitcher';
import { cn } from '@/lib/cn';
import { getDictionary, localePath, type Locale } from '@/i18n';

export default function SiteHeader({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const links = [
    { href: '/projects', label: t.nav.projects },
    { href: '/blog', label: t.nav.blog },
    { href: '/about', label: t.nav.about },
  ];

  // Chiude il menu mobile al cambio pagina.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Chiude il menu con Esc o cliccando fuori dall'header.
  useEffect(() => {
    if (!menuOpen) return;

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setMenuOpen(false);
    }

    function onPointerDown(e: PointerEvent) {
      if (!headerRef.current?.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-line/60 bg-bg/80 backdrop-blur-md"
    >
      <div className="mx-auto flex h-[var(--header-h)] w-full max-w-page items-center justify-between gap-2 px-4 sm:px-6">
        <Link
          href={localePath(lang)}
          className="shrink-0 font-mono text-[13px] font-medium tracking-tight text-ink transition-opacity duration-150 hover:opacity-60"
        >
          filippo<span className="text-faint">.maretti</span>
        </Link>

        <div className="flex items-center gap-1.5 sm:gap-1">
          <nav className="hidden items-center gap-1 sm:flex">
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
          </nav>

          <LocaleSwitcher lang={lang} label={t.a11y.switchLanguage} />
          <ThemeToggle lightLabel={t.a11y.toLightTheme} darkLabel={t.a11y.toDarkTheme} />

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? t.a11y.closeMenu : t.a11y.openMenu}
            className="inline-flex size-9 items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors duration-150 hover:border-line-strong hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:hidden"
          >
            <span aria-hidden>{menuOpen ? <CloseIcon /> : <MenuIcon />}</span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-line/60 bg-bg/95 px-4 py-3 backdrop-blur-md sm:hidden"
        >
          <div className="flex flex-col gap-1">
            {links.map(({ href, label }) => {
              const target = localePath(lang, href);
              const isActive = pathname === target || pathname.startsWith(`${target}/`);
              return (
                <Link
                  key={href}
                  href={target}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'rounded-inner px-3 py-2.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
                    isActive
                      ? 'bg-surface-2 text-ink'
                      : 'text-muted hover:bg-surface-2 hover:text-ink',
                  )}
                >
                  {label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}

function MenuIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}
