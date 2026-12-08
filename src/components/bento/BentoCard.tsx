'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/cn';
import { isExternal, externalLinkProps } from '@/lib/links';
import { item, staticItem, hoverSpring } from '@/components/motion/variants';

export type BentoArea =
  | 'hero'
  | 'post'
  | 'proj1'
  | 'proj2'
  | 'about'
  | 'stack'
  | 'contact'
  | 'scene'
  | 'gh'
  | 'stats'
  | 'clock';

interface BentoCardProps {
  /** Cella nominata di BentoGrid; attiva solo da lg in su. */
  area: BentoArea;
  /** Span usato su mobile (< sm), dove la griglia è a 2 colonne. Default 2 (tutta la larghezza). */
  colSpan?: 1 | 2;
  /** Span usato su tablet (sm..lg), dove la griglia è a 2 colonne. */
  smColSpan?: 1 | 2;
  /** Interno o esterno: un URL assoluto esce da next/link e apre in una nuova scheda. */
  href?: string;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

// Classi letterali: Tailwind le trova nello scan del sorgente.
const areaMap: Record<BentoArea, string> = {
  hero: 'lg:[grid-area:hero]',
  post: 'lg:[grid-area:post]',
  proj1: 'lg:[grid-area:proj1]',
  proj2: 'lg:[grid-area:proj2]',
  about: 'lg:[grid-area:about]',
  stack: 'lg:[grid-area:stack]',
  contact: 'lg:[grid-area:contact]',
  scene: 'lg:[grid-area:scene]',
  gh: 'lg:[grid-area:gh]',
  stats: 'lg:[grid-area:stats]',
  clock: 'lg:[grid-area:clock]',
};

const colSpanMap = { 1: 'col-span-1', 2: 'col-span-2' } as const;
const smSpanMap = { 1: 'sm:col-span-1', 2: 'sm:col-span-2' } as const;
const paddingMap = { none: 'p-0', sm: 'p-4', md: 'p-4 sm:p-5', lg: 'p-5 sm:p-6' } as const;

const MotionLink = motion.create(Link);

export default function BentoCard({
  area,
  colSpan = 2,
  smColSpan = 1,
  href,
  className,
  padding = 'md',
  children,
}: BentoCardProps) {
  const reduce = useReducedMotion();

  const classes = cn(
    'card-surface relative min-w-0 overflow-hidden',
    // Il sollevamento lo fa motion (whileHover), quindi qui si anima solo la cornice.
    'transition-[border-color,box-shadow] duration-200 ease-out',
    colSpanMap[colSpan],
    smSpanMap[smColSpan],
    areaMap[area],
    paddingMap[padding],
    href &&
      'group block cursor-pointer hover:border-line-strong hover:shadow-lift focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
    className,
  );

  const variants = reduce ? staticItem : item;

  if (href) {
    const linkProps = {
      className: classes,
      variants,
      whileHover: reduce ? undefined : { y: -3, transition: hoverSpring },
      whileTap: reduce ? undefined : { y: -1, transition: hoverSpring },
    };

    if (isExternal(href)) {
      return (
        <motion.a href={href} {...externalLinkProps(href)} {...linkProps}>
          {children}
        </motion.a>
      );
    }

    return (
      <MotionLink href={href} {...linkProps}>
        {children}
      </MotionLink>
    );
  }

  return (
    <motion.div className={classes} variants={variants}>
      {children}
    </motion.div>
  );
}
