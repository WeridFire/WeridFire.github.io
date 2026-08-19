import { MDXRemote } from 'next-mdx-remote/rsc';
import rehypePrettyCode from 'rehype-pretty-code';
import remarkGfm from 'remark-gfm';
import { remarkMermaid } from './remarkMermaid';
import mdxComponents from '@/mdx-components';
import { getDictionary, type Locale } from '@/i18n';

/** Unico punto di configurazione del rendering MDX, condiviso da blog e progetti. */
export default function Mdx({ source, lang }: { source: string; lang: Locale }) {
  return (
    <MDXRemote
      source={source}
      options={{
        mdxOptions: {
          // remark-gfm serve per tabelle, strikethrough e autolink: MDX di suo è solo CommonMark.
          remarkPlugins: [remarkGfm, remarkMermaid],
          // rehype-pretty-code emette entrambi i temi; global.css mostra quello attivo.
          rehypePlugins: [
            [rehypePrettyCode as never, { themes: { light: 'github-light', dark: 'github-dark' } }],
          ],
        },
      }}
      // `lang` è la lingua dell'interfaccia, non quella del contenuto: i comandi del viewer
      // restano nella lingua scelta anche quando l'articolo è un fallback.
      components={mdxComponents(getDictionary(lang).figure)}
    />
  );
}
