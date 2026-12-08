'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import BentoCard from './BentoCard';
import { Eyebrow } from './CardParts';
import { cn } from '@/lib/cn';
import { siteConfig } from '@/lib/site';
import { fill, getDictionary, type Locale } from '@/i18n';

/**
 * Heatmap dei contributi GitHub, disegnata a mano con i token del tema.
 *
 * Il sito è un export statico: il dato arriva da una fetch client-side al mount,
 * quindi la card deve reggere rete lenta, API giù e risposta di forma inattesa.
 * Lo scheletro ha le stesse identiche dimensioni del grafico pieno, così il
 * passaggio da caricamento a dato non muove nulla nel layout.
 */

const API = `https://github-contributions-api.jogruber.de/v4/${siteConfig.githubUser}?y=last`;

const CACHE_KEY = 'gh-contributions';
const CACHE_TTL = 6 * 60 * 60 * 1000;

const DAYS_PER_WEEK = 7;

/**
 * Nessuna misura fissa: le colonne sono `1fr` e il distanziamento è in `cqw`, così
 * l'intero grafico è una scalatura della larghezza della card e ci sta sempre dentro,
 * senza barra di scorrimento. L'altezza segue da sé perché ogni cella è quadrata, e
 * il raggio in percentuale resta proporzionato anche quando le celle si stringono.
 * `self-start` toglie lo stretch di riga, che sovrascriverebbe l'altezza di aspect-square.
 */
const CELL = 'aspect-square self-start rounded-[18%]';

// Classi letterali: Tailwind le trova nello scan del sorgente.
// Un solo colore a opacità crescente — resta leggibile in entrambi i temi.
const LEVEL_CLASS = ['bg-surface-2', 'bg-accent/25', 'bg-accent/45', 'bg-accent/70', 'bg-accent'];

interface Day {
  date: string;
  count: number;
  level: number;
}

type State =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ready'; total: number; cells: (Day | null)[] };

/** Validazione difensiva: un JSON di forma diversa deve finire nello stato d'errore, non in un crash. */
function parseDays(raw: unknown): Day[] | null {
  if (!raw || typeof raw !== 'object') return null;
  const contributions = (raw as { contributions?: unknown }).contributions;
  if (!Array.isArray(contributions) || contributions.length === 0) return null;

  const days: Day[] = [];
  for (const entry of contributions) {
    if (!entry || typeof entry !== 'object') return null;
    const { date, count, level } = entry as Record<string, unknown>;
    if (typeof date !== 'string' || typeof count !== 'number' || typeof level !== 'number') return null;
    days.push({ date, count, level: Math.min(4, Math.max(0, Math.round(level))) });
  }
  return days;
}

/**
 * Da elenco piatto di giorni a celle in ordine di colonna: la griglia CSS ha
 * `grid-flow-col` su 7 righe, quindi ogni gruppo di 7 celle è una settimana.
 * Il riempimento iniziale allinea il primo giorno alla sua riga (0 = domenica).
 */
function toCells(days: Day[]): (Day | null)[] {
  const offset = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  const cells: (Day | null)[] = [...Array<null>(offset).fill(null), ...days];
  while (cells.length % DAYS_PER_WEEK !== 0) cells.push(null);
  return cells;
}

function readCache(): Day[] | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const { ts, days } = JSON.parse(raw) as { ts: number; days: unknown };
    if (Date.now() - ts > CACHE_TTL) return null;
    return parseDays({ contributions: days });
  } catch {
    return null;
  }
}

function writeCache(days: Day[]): void {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), days }));
  } catch {
    // sessionStorage può essere negato (navigazione privata, storage pieno): la cache è un extra.
  }
}

function ready(days: Day[]): State {
  return {
    status: 'ready',
    total: days.reduce((sum, day) => sum + day.count, 0),
    cells: toCells(days),
  };
}

export default function GithubGraphCard({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  const [state, setState] = useState<State>({ status: 'loading' });
  const abortRef = useRef<AbortController | null>(null);

  const load = useCallback((useCache: boolean) => {
    setState({ status: 'loading' });

    const cached = useCache ? readCache() : null;
    if (cached) {
      setState(ready(cached));
      return;
    }

    const controller = new AbortController();
    abortRef.current?.abort();
    abortRef.current = controller;

    fetch(API, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then((raw: unknown) => {
        const days = parseDays(raw);
        if (!days) throw new Error('unexpected shape');
        writeCache(days);
        setState(ready(days));
      })
      .catch(() => {
        if (controller.signal.aborted) return;
        setState({ status: 'error' });
      });
  }, []);

  useEffect(() => {
    load(true);
    return () => abortRef.current?.abort();
  }, [load]);

  const totalLabel =
    state.status === 'ready' ? fill(t.bento.github.total, { n: state.total }) : t.bento.github.loading;

  // Un anno pieno anche da vuoto: lo scheletro e il placeholder d'errore occupano
  // lo stesso spazio del grafico, così non c'è salto quando il dato arriva.
  const cells: (Day | null)[] = state.status === 'ready' ? state.cells : Array(53 * DAYS_PER_WEEK).fill(null);

  // Ricavato dai dati e non fissato a 53: un anno bisestile può valere una colonna in più,
  // e una colonna implicita si dimensionerebbe con regole diverse dalle altre.
  const weeks = cells.length / DAYS_PER_WEEK;

  return (
    <BentoCard area="gh" smColSpan={2}>
      <div className="flex h-full flex-col gap-3">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <Eyebrow>{t.bento.github.label}</Eyebrow>
          {state.status === 'ready' && (
            <span className="font-mono text-xs text-faint">
              {fill(t.bento.github.total, { n: state.total })}
            </span>
          )}
        </div>

        {/* @container: è la larghezza di questo box che il gap in cqw insegue.
            flex-col + justify-center tiene il grafico centrato nello spazio che avanza
            in altezza, invece di appoggiarlo in alto quando la card è più alta di lui. */}
        <div className="@container flex min-h-0 flex-1 flex-col justify-center">
          <div
            role="img"
            aria-label={totalLabel}
            style={{ ['--gh-weeks' as string]: String(weeks) }}
            className="grid w-full grid-flow-col grid-cols-[repeat(var(--gh-weeks),minmax(0,1fr))] grid-rows-[repeat(7,auto)] gap-[0.35cqw]"
          >
            {cells.map((day, i) => (
              <span
                key={day ? day.date : `empty-${i}`}
                title={day ? `${day.count} · ${day.date}` : undefined}
                className={cn(
                  CELL,
                  !day && 'bg-transparent',
                  day && LEVEL_CLASS[day.level],
                  state.status === 'loading' && 'animate-pulse bg-surface-2 motion-reduce:animate-none',
                  state.status === 'error' && 'bg-surface-2 opacity-50',
                )}
              />
            ))}
          </div>
        </div>

        {state.status === 'error' ? (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <p className="text-xs text-muted">{t.bento.github.error}</p>
            <button
              type="button"
              onClick={() => load(false)}
              className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-ink transition-colors duration-150 hover:border-line-strong hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {t.bento.github.retry}
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-faint">
            <span>{t.bento.github.less}</span>
            {LEVEL_CLASS.map((level) => (
              <span key={level} aria-hidden className={cn('size-[9px] rounded-[2px]', level)} />
            ))}
            <span>{t.bento.github.more}</span>
          </div>
        )}
      </div>
    </BentoCard>
  );
}
