import PageContainer from './PageContainer';
import BackLink from './BackLink';
import ArticleHeader from './ArticleHeader';
import FallbackNotice from './FallbackNotice';
import { localePath, type Locale } from '@/i18n';

interface ArticleLayoutProps {
  lang: Locale;
  title: string;
  description: string;
  publishDate: Date;
  dateOptions?: Intl.DateTimeFormatOptions;
  tags: string[];
  readTime?: string;
  actions?: React.ReactNode;
  /** Percorso senza prefisso di lingua, es. '/blog'. */
  backHref: string;
  backLabel: string;
  /** Lingua effettiva del contenuto, se diversa da quella richiesta. */
  fallbackFrom?: Locale;
  children: React.ReactNode;
}

export default function ArticleLayout({
  lang,
  title,
  description,
  publishDate,
  dateOptions,
  tags,
  readTime,
  actions,
  backHref,
  backLabel,
  fallbackFrom,
  children,
}: ArticleLayoutProps) {
  return (
    <PageContainer>
      <BackLink href={localePath(lang, backHref)} label={backLabel} />
      <ArticleHeader
        lang={lang}
        title={title}
        description={description}
        publishDate={publishDate}
        dateOptions={dateOptions}
        tags={tags}
        readTime={readTime}
        actions={actions}
      />
      <hr className="mb-10 border-line" />
      {fallbackFrom && <FallbackNotice lang={lang} from={fallbackFrom} />}
      <article lang={fallbackFrom ?? lang} className="prose prose-neutral min-w-0 max-w-none">
        {children}
      </article>
    </PageContainer>
  );
}
