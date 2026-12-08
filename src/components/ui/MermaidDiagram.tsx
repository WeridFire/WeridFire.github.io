'use client';

import { useEffect, useId, useState } from 'react';
import mermaid from 'mermaid';
import ZoomableFigure, { type FigureLabels } from './ZoomableFigure';

const palettes = {
  light: {
    background: '#ffffff',
    mainBkg: '#f4f3f0',
    nodeBorder: 'rgba(10,10,10,0.14)',
    clusterBkg: '#faf9f7',
    clusterBorder: 'rgba(10,10,10,0.07)',
    titleColor: '#0a0a0a',
    primaryColor: '#f4f3f0',
    primaryTextColor: '#0a0a0a',
    primaryBorderColor: 'rgba(10,10,10,0.14)',
    lineColor: '#a3a09b',
    secondaryColor: '#eceae6',
    tertiaryColor: '#faf9f7',
    edgeLabelBackground: '#ffffff',
  },
  dark: {
    background: '#141416',
    mainBkg: '#1c1c1f',
    nodeBorder: 'rgba(255,255,255,0.18)',
    clusterBkg: '#141416',
    clusterBorder: 'rgba(255,255,255,0.08)',
    titleColor: '#fafaf9',
    primaryColor: '#1c1c1f',
    primaryTextColor: '#fafaf9',
    primaryBorderColor: 'rgba(255,255,255,0.18)',
    lineColor: '#71717a',
    secondaryColor: '#26262a',
    tertiaryColor: '#141416',
    edgeLabelBackground: '#141416',
  },
} as const;

interface Rendered {
  markup: string;
  width: number;
  height: number;
}

function currentTheme(): 'light' | 'dark' {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

/**
 * mermaid emette `width="100%"` più un `max-width` in pixel: un SVG che si allarga quanto il
 * contenitore e non ha quindi dimensioni proprie. Toglierli e leggere il viewBox rende il
 * diagramma misurabile e scalabile come un'immagine — requisito del viewer zoomabile.
 *
 * Si lavora sul solo tag di apertura invece di ri-parsare l'SVG: il markup contiene le
 * etichette HTML dei nodi dentro `foreignObject`, che non è detto sia XML ben formato.
 */
function normalize(svg: string): Rendered | null {
  const root = svg.match(/<svg[^>]*>/i);
  if (!root || root.index === undefined) return null;

  const box = root[0]
    .match(/viewBox="([^"]+)"/i)?.[1]
    .split(/[\s,]+/)
    .map(Number);
  if (!box || box.length !== 4 || !box[2] || !box[3]) return null;

  // `\s` prima di width/height evita di toccare stroke-width.
  const open = root[0]
    .replace(/\s(?:width|height)="[^"]*"/gi, '')
    .replace(/max-width:[^;"]*;?/gi, '');

  return {
    markup: open + svg.slice(root.index + root[0].length),
    width: box[2],
    height: box[3],
  };
}

export default function MermaidDiagram({ chart, labels }: { chart: string; labels: FigureLabels }) {
  const rawId = useId().replace(/:/g, '');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [diagram, setDiagram] = useState<Rendered | null>(null);

  // Il diagramma è generato come SVG con colori "cotti" dentro: va rifatto a ogni cambio tema.
  useEffect(() => {
    setTheme(currentTheme());
    const observer = new MutationObserver(() => setTheme(currentTheme()));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let cancelled = false;

    mermaid.initialize({
      startOnLoad: false,
      theme: 'base',
      themeVariables: {
        ...palettes[theme],
        fontFamily: 'var(--font-geist), system-ui, -apple-system, sans-serif',
        fontSize: '13px',
      },
    });

    mermaid.render(`mermaid-${rawId}-${theme}`, chart).then(({ svg }) => {
      if (!cancelled) setDiagram(normalize(svg));
    });

    return () => {
      cancelled = true;
    };
  }, [chart, rawId, theme]);

  return (
    <ZoomableFigure
      labels={labels}
      disabled={!diagram}
      className="flex min-h-32 justify-center rounded-card border border-line bg-surface px-4 py-6 sm:px-6 sm:py-8"
    >
      {diagram && (
        <span
          // aspect-ratio dal viewBox: l'SVG riempie il contenitore, che tiene le proporzioni
          // sia inline (largo al massimo quanto la card) sia nel viewer a schermo intero.
          className="block min-w-0 max-w-full [&>svg]:block [&>svg]:h-full [&>svg]:w-full"
          style={{
            width: `${diagram.width}px`,
            maxWidth: '100%',
            aspectRatio: `${diagram.width} / ${diagram.height}`,
          }}
          dangerouslySetInnerHTML={{ __html: diagram.markup }}
        />
      )}
    </ZoomableFigure>
  );
}
