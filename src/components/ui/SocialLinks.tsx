import { siteConfig } from '@/lib/site';
import { externalLinkProps } from '@/lib/links';

/**
 * `list` — riga con etichetta, usata nella card contatti.
 * `icons` — sole icone, usata nel footer.
 */
export default function SocialLinks({ variant }: { variant: 'list' | 'icons' }) {
  if (variant === 'icons') {
    return (
      <div className="flex items-center gap-1">
        {siteConfig.socials.map(({ label, href, icon }) => (
          <a
            key={label}
            href={href}
            {...externalLinkProps(href)}
            aria-label={label}
            className="inline-flex size-9 items-center justify-center rounded-full text-muted transition-colors duration-150 hover:bg-surface-2 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span aria-hidden dangerouslySetInnerHTML={{ __html: icon }} />
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-0.5">
      {siteConfig.socials.map(({ label, href, icon }) => (
        <a
          key={label}
          href={href}
          {...externalLinkProps(href)}
          className="group/link -mx-2 flex items-center gap-2.5 rounded-inner px-2 py-1.5 text-sm font-medium text-ink transition-colors duration-150 hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <span
            aria-hidden
            className="text-muted transition-colors duration-150 group-hover/link:text-ink"
            dangerouslySetInnerHTML={{ __html: icon }}
          />
          <span className="min-w-0 truncate">{label}</span>
          <span
            aria-hidden
            className="ml-auto text-xs text-faint opacity-0 transition-opacity duration-150 group-hover/link:opacity-100"
          >
            ↗
          </span>
        </a>
      ))}
    </div>
  );
}
