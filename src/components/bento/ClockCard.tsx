'use client';

import { useEffect, useState } from 'react';
import BentoCard from './BentoCard';
import { Eyebrow } from './CardParts';
import { siteConfig } from '@/lib/site';
import { getDictionary, type Locale } from '@/i18n';

/**
 * Ora locale. Il valore reale si legge solo nell'effetto: server e primo render
 * client mostrano entrambi il segnaposto, quindi l'idratazione non trova
 * differenze. I due punti lampeggiano via CSS, così basta un tick lento.
 */

const PLACEHOLDER = { hours: '--', minutes: '--', offset: '' };

function readTime(timeZone: string): typeof PLACEHOLDER {
  const now = new Date();
  const [hours, minutes] = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
    .format(now)
    .split(':');

  // `shortOffset` non è ovunque: senza, la riga dell'offset semplicemente non compare.
  let offset = '';
  try {
    offset =
      new Intl.DateTimeFormat('en-GB', { timeZone, timeZoneName: 'shortOffset' })
        .formatToParts(now)
        .find((part) => part.type === 'timeZoneName')?.value ?? '';
  } catch {
    offset = '';
  }

  return { hours, minutes, offset };
}

export default function ClockCard({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  const [time, setTime] = useState(PLACEHOLDER);

  useEffect(() => {
    const tick = () => setTime(readTime(siteConfig.clockTimeZone));
    tick();
    const id = setInterval(tick, 20_000);
    return () => clearInterval(id);
  }, []);

  return (
    <BentoCard area="clock" colSpan={1}>
      <div className="flex h-full flex-col gap-3">
        <Eyebrow>{t.bento.clock.label}</Eyebrow>

        <div className="flex flex-1 flex-col justify-center gap-1">
          <p className="font-mono text-2xl font-semibold tracking-tight text-ink tabular-nums sm:text-3xl">
            {time.hours}
            <span className="animate-pulse text-faint motion-reduce:animate-none">:</span>
            {time.minutes}
          </p>
          <p className="text-xs leading-snug text-muted">{t.bento.clock.cities}</p>
          {time.offset && <p className="font-mono text-[10px] text-faint">{time.offset}</p>}
        </div>
      </div>
    </BentoCard>
  );
}
