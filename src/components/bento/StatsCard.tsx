import BentoCard from './BentoCard';
import { Eyebrow } from './CardParts';
import { siteConfig } from '@/lib/site';
import { getDictionary, type Locale } from '@/i18n';

export default function StatsCard({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  const { id, value } = siteConfig.stats[0];

  return (
    <BentoCard area="stats" colSpan={1}>
      <div className="flex h-full flex-col gap-3">
        <Eyebrow>{t.bento.stats.label}</Eyebrow>

        <div className="flex flex-1 flex-col items-center justify-center gap-1 text-center">
          <p className="display text-3xl text-ink tabular-nums sm:text-4xl">{value}</p>
          <p className="text-xs leading-snug text-muted">{t.bento.stats[id]}</p>
        </div>
      </div>
    </BentoCard>
  );
}
