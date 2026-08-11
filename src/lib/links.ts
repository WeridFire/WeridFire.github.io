export function isExternal(href: string): boolean {
  return href.startsWith('http') || href.startsWith('mailto:');
}

/**
 * Attributi da applicare a un `<a>` che può puntare fuori dal sito.
 * Su un link interno restituisce un oggetto vuoto, così lo spread è sempre sicuro.
 */
export function externalLinkProps(href: string): { target?: '_blank'; rel?: string } {
  return isExternal(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {};
}
