import Link from 'next/link';

interface BackLinkProps {
  href: string;
  label: string;
}

export default function BackLink({ href, label }: BackLinkProps) {
  return (
    <Link
      href={href}
      className="group mb-10 inline-flex items-center gap-1.5 text-sm text-muted transition-colors duration-150 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <span aria-hidden className="transition-transform duration-150 group-hover:-translate-x-0.5">
        ←
      </span>
      {label}
    </Link>
  );
}
