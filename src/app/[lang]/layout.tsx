import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import '@/styles/global.css';
import { alternates, getDictionary, locales, localeTag, toLocale } from '@/i18n';
import { siteConfig } from '@/lib/site';
import SiteHeader from '@/components/layout/SiteHeader';
import SiteFooter from '@/components/layout/SiteFooter';

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' });
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = toLocale((await params).lang);
  const t = getDictionary(lang);

  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: t.meta.name, template: '%s — Filippo Maretti' },
    description: t.meta.description,
    alternates: alternates(lang),
    openGraph: {
      type: 'website',
      title: t.meta.name,
      description: t.meta.description,
      locale: localeTag[lang].replace('-', '_'),
    },
    twitter: { card: 'summary_large_image', title: t.meta.name, description: t.meta.description },
  };
}

// Applica il tema prima del primo paint, altrimenti la pagina lampeggia al cambio.
// Il default è light a prescindere dalle preferenze di sistema: il dark si attiva
// solo se il visitatore lo ha scelto esplicitamente col toggle.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="dark"){t="light"}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="light"}})()`;

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const lang = toLocale((await params).lang);

  return (
    <html lang={lang} className={`${geist.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </head>
      <body>
        <SiteHeader lang={lang} />
        {children}
        <SiteFooter lang={lang} />
      </body>
    </html>
  );
}
