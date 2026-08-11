import { cn } from '@/lib/cn';

/** Etichetta monospace in alto alla card. */
export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn('eyebrow', className)}>{children}</p>;
}

/** Freccia che entra all'hover della card. Richiede `group` sul contenitore. */
export function ArrowHint({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        'shrink-0 -translate-x-1 text-sm text-faint opacity-0 transition-all duration-200 ease-out',
        'group-hover:translate-x-0 group-hover:text-accent group-hover:opacity-100',
        'group-focus-visible:translate-x-0 group-focus-visible:text-accent group-focus-visible:opacity-100',
        className,
      )}
    >
      →
    </span>
  );
}
