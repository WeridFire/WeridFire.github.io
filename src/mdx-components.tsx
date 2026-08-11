import type { MDXComponents } from 'mdx/types';
import MermaidDiagram from '@/components/ui/MermaidDiagram';

/** Componenti disponibili dentro gli MDX; `remarkMermaid` produce <Mermaid />. */
const mdxComponents: MDXComponents = {
  Mermaid: MermaidDiagram,
};

export default mdxComponents;
