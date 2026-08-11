import type { Variants } from 'motion/react';

/** Easing "expo out" — parte veloce e si posa, coerente con l'entrata delle card. */
export const EASE = [0.22, 1, 0.36, 1] as const;

export const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.04 } },
};

export const item: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

/** Varianti neutre da usare quando l'utente ha chiesto meno movimento. */
export const staticItem: Variants = {
  hidden: { opacity: 1, y: 0 },
  show: { opacity: 1, y: 0 },
};

export const hoverSpring = { type: 'spring', stiffness: 400, damping: 30 } as const;
