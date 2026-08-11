import BentoCard from './BentoCard';
import { Eyebrow } from './CardParts';
import { siteConfig } from '@/lib/site';
import { getDictionary, type Locale } from '@/i18n';

export default function StackCard({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);

  return (
    <BentoCard area="stack">
      <div className="flex h-full flex-col gap-3">
        <Eyebrow>{t.bento.stack}</Eyebrow>
        <div className="flex flex-wrap content-start gap-1.5">
          {siteConfig.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-line bg-surface-2 px-2 py-1 font-mono text-[11px] text-muted"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </BentoCard>
  );
}
