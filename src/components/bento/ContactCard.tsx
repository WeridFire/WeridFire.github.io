import BentoCard from './BentoCard';
import { Eyebrow } from './CardParts';
import SocialLinks from '@/components/ui/SocialLinks';
import { getDictionary, type Locale } from '@/i18n';

export default function ContactCard({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);

  return (
    <BentoCard area="contact" smColSpan={2}>
      <div className="flex h-full flex-col gap-3">
        <Eyebrow>{t.bento.contacts}</Eyebrow>
        <SocialLinks variant="list" />
      </div>
    </BentoCard>
  );
}
