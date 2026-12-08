import Tag from '@/components/ui/Tag';
import { formatDate } from '@/lib/format';
import type { Locale } from '@/i18n';

interface ArticleHeaderProps {
  lang: Locale;
  title: string;
  description: string;
  publishDate: Date;
  dateOptions?: Intl.DateTimeFormatOptions;
  tags: string[];
  readTime?: string;
  actions?: React.ReactNode;
}

export default function ArticleHeader({
  lang,
  title,
  description,
  publishDate,
  dateOptions,
  tags,
  readTime,
  actions,
}: ArticleHeaderProps) {
  return (
    <header className="mb-10 flex flex-col gap-4">
      <div className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1">
        <span>{formatDate(publishDate, lang, dateOptions)}</span>
        {readTime && (
          <>
            <span aria-hidden>·</span>
            <span>{readTime}</span>
          </>
        )}
      </div>

      <h1 className="display text-[1.75rem] leading-[1.08] text-ink sm:text-[2.75rem] sm:leading-[0.95]">
        {title}
      </h1>

      <p className="text-base leading-relaxed text-muted">{description}</p>

      <div className="flex flex-wrap gap-2 pt-1">
        {tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>

      {actions && <div className="flex flex-wrap gap-3 pt-2">{actions}</div>}
    </header>
  );
}
