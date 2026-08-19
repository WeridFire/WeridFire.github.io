'use client';

import ZoomableFigure, { type FigureLabels } from './ZoomableFigure';

interface ArticleImageProps {
  src?: string;
  alt?: string;
  title?: string;
  labels: FigureLabels;
}

/**
 * Sostituisce `img` negli MDX. Niente `next/image`: le immagini degli articoli arrivano
 * da Markdown senza dimensioni note e il sito è un export statico senza optimizer.
 */
export default function ArticleImage({ src, alt = '', title, labels }: ArticleImageProps) {
  if (!src) return null;

  return (
    <ZoomableFigure labels={labels}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} title={title} loading="lazy" className="mx-auto block h-auto max-w-full" />
    </ZoomableFigure>
  );
}
