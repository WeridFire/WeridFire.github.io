'use client';

import { motion, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/cn';
import { container } from '@/components/motion/variants';

interface BentoGridProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Griglia esplicita: su lg le 24 celle sono assegnate per nome via grid-template-areas,
 * così non restano buchi da auto-placement. Sotto lg si degrada a 2 colonne / 1 colonna,
 * dove conta l'ordine DOM dei figli (vedi app/[lang]/page.tsx).
 *
 * 6×4 invece di 4×3: a --bento-h invariata le celle diventano quadrate (~12.5rem sulla
 * shell minima), la granularità che serve alle card piccole dell'ultima riga senza che
 * il bento sfondi la piega.
 *
 *   hero   hero   hero   post   post   stack
 *   hero   hero   hero   proj1  proj1  contact
 *   about  about  proj2  proj2  scene  scene
 *   gh     gh     gh     gh     stats  clock
 */
const AREAS = [
  '"hero hero hero post post stack"',
  '"hero hero hero proj1 proj1 contact"',
  '"about about proj2 proj2 scene scene"',
  '"gh gh gh gh stats clock"',
].join(' ');

export default function BentoGrid({ children, className }: BentoGridProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      variants={container}
      initial={reduce ? false : 'hidden'}
      animate="show"
      style={{ ['--bento-areas' as string]: AREAS }}
      className={cn(
        'mx-auto grid w-full max-w-page grid-cols-1 gap-3 px-4 sm:grid-cols-2 sm:px-6',
        // --bento-h (global.css) chiude la griglia esattamente a fondo schermo mantenendo il 3:2
        // con max-w-page, che scala insieme. min-h e non h: se il contenuto supera l'altezza
        // calcolata la griglia cresce invece di tagliare testo e bottoni.
        'lg:min-h-[var(--bento-h)] lg:grid-cols-6',
        // minmax(min-content,1fr): righe di pari altezza che però non scendono mai sotto il contenuto,
        // altrimenti overflow-hidden sulle card taglia testo e bottoni.
        'lg:grid-rows-[repeat(4,minmax(min-content,1fr))]',
        'lg:[grid-template-areas:var(--bento-areas)]',
        className,
      )}
    >
      {children}
    </motion.div>
  );
}
