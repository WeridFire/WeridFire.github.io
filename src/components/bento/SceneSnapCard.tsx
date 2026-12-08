import BentoCard from './BentoCard';
import { Eyebrow, ArrowHint } from './CardParts';
import { siteConfig } from '@/lib/site';
import { getDictionary, type Locale } from '@/i18n';

/**
 * Il logotipo in `public/scenesnap.svg` ha il fill nero cablato, quindi sparirebbe
 * in dark. Usato come mask su un fondo `bg-ink` prende invece il colore del tema,
 * e l'asset resta un file statico (nessun path SVG inlinato nel bundle).
 * Il viewBox è 130×29: `aspect` tiene il rapporto al variare della larghezza.
 */
function ScenesnapWordmark({ label }: { label: string }) {
  return (
    <span
      role="img"
      aria-label={label}
      className="block aspect-130/29 w-full max-w-52 bg-ink sm:max-w-72"
      style={{
        maskImage: 'url(/scenesnap.svg)',
        WebkitMaskImage: 'url(/scenesnap.svg)',
        maskSize: 'contain',
        WebkitMaskSize: 'contain',
        maskRepeat: 'no-repeat',
        WebkitMaskRepeat: 'no-repeat',
        maskPosition: 'center',
        WebkitMaskPosition: 'center',
      }}
    />
  );
}

export default function SceneSnapCard({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  const { name, url } = siteConfig.scenesnap;

  return (
    <BentoCard area="scene" href={url}>
      {/* Stesso alone dell'hero: distingue la card senza introdurre un secondo colore. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-10 -right-8 size-32 rounded-full bg-accent-soft blur-2xl"
      />

      <div className="relative z-10 flex h-full flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <Eyebrow>{t.bento.scenesnap}</Eyebrow>
          <ArrowHint />
        </div>

        {/* Il logotipo da solo: scrive già il nome, e l'eyebrow dà il contesto. */}
        <div className="flex min-h-16 flex-1 items-center justify-center sm:min-h-0">
          <ScenesnapWordmark label={name} />
        </div>
      </div>
    </BentoCard>
  );
}
