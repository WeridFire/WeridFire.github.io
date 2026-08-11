'use client';

import { useEffect, useRef, useState, useId } from 'react';
import mermaid from 'mermaid';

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

function currentTheme(): 'light' | 'dark' {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

export default function MermaidDiagram({ chart }: { chart: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const rawId = useId().replace(/:/g, '');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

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
      if (cancelled || !ref.current) return;
      ref.current.innerHTML = svg;
      const svgEl = ref.current.querySelector('svg');
      if (svgEl) {
        svgEl.style.maxWidth = '100%';
        svgEl.style.height = 'auto';
        svgEl.removeAttribute('width');
      }
    });

    return () => {
      cancelled = true;
    };
  }, [chart, rawId, theme]);

  return (
    <div
      ref={ref}
      className="my-8 flex justify-center overflow-x-auto rounded-card border border-line bg-surface px-6 py-8"
    />
  );
}
