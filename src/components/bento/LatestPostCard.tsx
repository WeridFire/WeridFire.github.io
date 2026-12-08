import BentoCard from './BentoCard';
import { Eyebrow, ArrowHint } from './CardParts';
import Tag from '@/components/ui/Tag';
import { getPosts } from '@/lib/content';
import { getDictionary, localePath, type Locale } from '@/i18n';

export default function LatestPostCard({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  const latest = getPosts(lang)[0];

  if (!latest) {
    return (
      <BentoCard area="post" smColSpan={2}>
        <Eyebrow>{t.bento.latestPost}</Eyebrow>
        <p className="mt-3 text-sm text-faint">{t.bento.noPosts}</p>
      </BentoCard>
    );
  }

  return (
    <BentoCard area="post" smColSpan={2} href={localePath(lang, `/blog/${latest.slug}`)}>
      <div className="flex h-full flex-col justify-between gap-4">
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <Eyebrow>{t.bento.latestPost}</Eyebrow>
            <ArrowHint />
          </div>
          <h2 className="text-xl leading-snug font-bold tracking-tight text-ink">{latest.title}</h2>
          <p className="line-clamp-2 text-sm leading-relaxed text-muted">{latest.description}</p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {latest.tags.slice(0, 2).map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
          <span className="shrink-0 font-mono text-xs text-faint">{latest.readTime}</span>
        </div>
      </div>
    </BentoCard>
  );
}
