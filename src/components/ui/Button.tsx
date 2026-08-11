import Link from 'next/link';
import { cn } from '@/lib/cn';
import { externalLinkProps, isExternal } from '@/lib/links';

interface ButtonProps {
  href?: string;
  variant?: 'primary' | 'ghost' | 'outline';
  className?: string;
  children: React.ReactNode;
}

const base =
  'inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

const variants = {
  primary: 'bg-ink text-bg hover:opacity-85',
  ghost: 'text-muted hover:bg-surface-2 hover:text-ink',
  outline: 'border border-line text-ink hover:border-line-strong hover:bg-surface-2',
} as const;

export default function Button({ href, variant = 'primary', className, children }: ButtonProps) {
  const classes = cn(base, variants[variant], className);

  if (href) {
    if (isExternal(href)) {
      return (
        <a href={href} className={classes} {...externalLinkProps(href)}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes}>
      {children}
    </button>
  );
}
