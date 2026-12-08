import Link from 'next/link';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  href: string;
  linkLabel: string;
}

export default function SectionHeader({ eyebrow, title, href, linkLabel }: SectionHeaderProps) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
      <div className="flex min-w-0 flex-col gap-2">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="display text-2xl text-ink sm:text-3xl">{title}</h2>
      </div>
      <Link
        href={href}
        className="group shrink-0 text-sm text-muted transition-colors duration-150 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        {linkLabel}{' '}
        <span aria-hidden className="inline-block transition-transform duration-150 group-hover:translate-x-0.5">
          →
        </span>
      </Link>
    </div>
  );
}
