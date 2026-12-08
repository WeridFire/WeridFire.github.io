import type { ComponentPropsWithoutRef } from 'react';
import type { MDXComponents } from 'mdx/types';
import MermaidDiagram from '@/components/ui/MermaidDiagram';
import ArticleImage from '@/components/ui/ArticleImage';
import type { FigureLabels } from '@/components/ui/ZoomableFigure';
import { cn } from '@/lib/cn';

/**
 * Componenti disponibili dentro gli MDX; `remarkMermaid` produce <Mermaid />.
 * È una factory perché diagrammi e immagini condividono il viewer zoomabile, i cui
 * comandi vanno etichettati nella lingua dell'interfaccia.
 */
export default function mdxComponents(figure: FigureLabels): MDXComponents {
  return {
    Mermaid: ({ chart }: { chart: string }) => <MermaidDiagram chart={chart} labels={figure} />,
    img: (props) => <ArticleImage {...props} labels={figure} />,
    table: ({ className, ...props }: ComponentPropsWithoutRef<'table'>) => (
      <div className="my-6 w-full overflow-x-auto">
        <table {...props} className={cn('my-0', className)} />
      </div>
    ),
  };
}
