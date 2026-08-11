import BentoCard from './BentoCard';
import { Eyebrow, ArrowHint } from './CardParts';
import Avatar from '@/components/ui/Avatar';
import { getDictionary, localePath, type Locale } from '@/i18n';

export default function AboutCard({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);

  return (
    <BentoCard area="about" smColSpan={2} href={localePath(lang, '/about')}>
      <div className="flex h-full flex-col justify-between gap-3">
        <div className="flex items-center justify-between gap-3">
          <Eyebrow>{t.bento.about}</Eyebrow>
          <ArrowHint />
        </div>

        <div className="flex items-center gap-4">
          <Avatar src="/profilepic.jpg" alt={t.about.name} size="md" />
          <div className="min-w-0">
            <p className="text-base font-semibold text-ink">{t.about.name}</p>
            <p className="text-sm text-muted">{t.bento.profileMeta}</p>
          </div>
        </div>

        {/* 2 righe e non 3: la card è passata a 2 celle di larghezza per una di altezza. */}
        <p className="line-clamp-2 text-sm leading-relaxed text-muted">{t.bento.profileBio}</p>
      </div>
    </BentoCard>
  );
}
