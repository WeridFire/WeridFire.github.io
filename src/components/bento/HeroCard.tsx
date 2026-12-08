import BentoCard from './BentoCard';
import Button from '@/components/ui/Button';
import { getDictionary, localePath, type Locale } from '@/i18n';

export default function HeroCard({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);

  return (
    <BentoCard area="hero" smColSpan={2} padding="none">
      <div className="relative h-full min-h-64 sm:min-h-80">
        {/* Alone d'accento in alto a destra: dà profondità senza introdurre un secondo colore. */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -right-16 size-72 rounded-full bg-accent-soft blur-3xl"
        />

        <div className="relative z-10 flex h-full flex-col justify-center gap-5 p-5 sm:gap-6 sm:p-8">
          <div className="flex max-w-96 flex-col gap-3 sm:max-w-[60%]">
            <h1 className="display text-[clamp(2.25rem,4.5vw,3.5rem)] text-ink">
              {t.hero.greeting}
              <br />
              {t.hero.name}
            </h1>
            <p className="text-[15px] leading-relaxed text-muted sm:text-base">{t.hero.tagline}</p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Button href={localePath(lang, '/projects')} variant="primary">
              {t.hero.ctaProjects}
            </Button>
            <Button href={localePath(lang, '/blog')} variant="outline">
              {t.hero.ctaBlog}
            </Button>
          </div>
        </div>

        {/* Piena altezza della card: la foto arriva fino al bordo superiore, senza banda vuota sopra. */}
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] sm:block">
          <img
            src="/selfiepic.png"
            alt={t.about.name}
            className="size-full object-contain object-bottom-right mask-[linear-gradient(to_top,transparent,black_6%)]"
          />
        </div>
      </div>
    </BentoCard>
  );
}
