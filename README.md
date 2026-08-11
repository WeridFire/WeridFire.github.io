# Portfolio — Filippo Maretti

Sito personale bilingue (italiano/inglese) costruito con **Next.js 15 App Router** e `output: 'export'`: la build produce HTML statico in `out/`, deployabile su qualsiasi CDN senza runtime Node.

## Stack

- Next.js 15, React 19, TypeScript 5
- Tailwind v4 (`@tailwindcss/postcss`) + `@tailwindcss/typography`
- `next-mdx-remote/rsc` + `gray-matter` + Zod per i contenuti MDX
- `rehype-pretty-code` + Shiki (dual theme github-light/github-dark)
- `motion` per le animazioni, `mermaid` per i diagrammi negli articoli

## Comandi

| Comando | Cosa fa |
| --- | --- |
| `npm run dev` | Server di sviluppo. |
| `npm run build` | Build + export statico in `out/`. |
| `npx tsc --noEmit` | Typecheck (verifica anche la completezza dei dizionari). |

## Struttura

```
public/
└─ index.html               # redirect di / verso /it o /en (lingua del browser)
src/
├─ app/[lang]/              # unico albero di route; [lang]/layout.tsx è il root layout
├─ components/
│  ├─ ui/                   # Button, Tag, Avatar, PostCard, ProjectCard, SocialLinks,
│  │                        # ThemeToggle, LocaleSwitcher, MermaidDiagram
│  ├─ bento/                # griglia della home
│  ├─ home/                 # sezioni sotto il bento
│  ├─ layout/               # header, footer, contenitori pagina/articolo
│  └─ motion/               # varianti e wrapper di animazione
├─ content/{it,en}/         # MDX di blog e progetti, una cartella per lingua
├─ i18n/                    # config, dizionari e helper di lingua
├─ lib/                     # content, mdx, format, links, site, cn
└─ styles/global.css        # token di tema, utility condivise, prose
```

## Bento della home

La griglia è definita una sola volta in [`src/components/bento/BentoGrid.tsx`](src/components/bento/BentoGrid.tsx): da `lg` in su è 6 colonne × 4 righe con `grid-template-areas` esplicite, sotto `lg` degrada a 2 colonne e poi a 1, dove conta l'ordine dei figli in [`src/app/[lang]/page.tsx`](src/app/[lang]/page.tsx). Per aggiungere una card servono tre modifiche allineate: il nome in `AREAS`, la stessa chiave in `BentoArea` + `areaMap` di [`BentoCard.tsx`](src/components/bento/BentoCard.tsx), e uno `smColSpan` sensato per il mobile. Ogni area deve restare un rettangolo, altrimenti il browser scarta l'intero `grid-template-areas`.

L'altezza del blocco resta governata da `--bento-h` in `global.css`: le righe si dividono quello spazio, non lo estendono.

`GithubGraphCard` è l'unica card che dipende dalla rete: essendo il sito un export statico, i contributi arrivano da una fetch client-side all'API pubblica `github-contributions-api.jogruber.de` al mount, con cache in `sessionStorage` (6 ore). La card ha tre stati — scheletro, dato, errore con bottone di retry — tutti della stessa altezza, così non produce layout shift. Se l'API cambia forma o sparisce, resta lo stato d'errore: non rompe la home. La heatmap non ha misure fisse: colonne a `1fr`, celle quadrate e distanziamento in `cqw`, quindi scala con la card e non introduce mai una barra di scorrimento.

## Internazionalizzazione

Le lingue attive sono definite in [`src/i18n/config.ts`](src/i18n/config.ts). Ogni pagina vive sotto `/<lingua>/…`; la root reindirizza a `/en` — in produzione tramite [`public/index.html`](public/index.html) (copiato in `out/index.html`, funziona anche senza JS), in sviluppo tramite `redirects()` in [`next.config.mjs`](next.config.mjs), che l'export statico ignora.

`defaultLocale` in `config.ts` resta `it`: non riguarda il routing ma la lingua a cui ripiegano i contenuti privi di traduzione.

**Aggiungere o modificare una stringa di interfaccia**

1. Aggiungila a [`src/i18n/dictionaries/it.ts`](src/i18n/dictionaries/it.ts) — è il dizionario di riferimento e ne definisce il tipo `Dictionary`.
2. Aggiungi la traduzione in [`src/i18n/dictionaries/en.ts`](src/i18n/dictionaries/en.ts): senza, `tsc` fallisce.
3. Nel componente: `const t = getDictionary(lang)`.

Helper disponibili in `@/i18n`: `localePath(lang, '/blog')` per i link interni, `plural(n, forms)` per i conteggi, `fill(template, values)` per i segnaposto `{chiave}`, `alternates(lang, path)` per canonical + hreflang in `generateMetadata`.

**Aggiungere un articolo o un progetto**

Crea lo stesso nome file in entrambe le cartelle, ad esempio `src/content/it/blog/mio-post.mdx` e `src/content/en/blog/mio-post.mdx`. Lo slug è il nome del file e deve coincidere tra le lingue; il frontmatter va tradotto tranne `publishDate`, `repoUrl`, `liveUrl`, `featured` e `draft`.

Se una traduzione manca, la pagina viene comunque generata: mostra il testo nella lingua disponibile preceduto da un avviso. La logica sta in `getBySlug` di [`src/lib/content.ts`](src/lib/content.ts).

## Contenuti e query

`src/lib/content.ts` è l'unico punto che legge il filesystem e ordina i contenuti: `getPosts(lang)` (pubblicati, dal più recente) e `getProjects(lang)` (in evidenza prima, poi per data). Usa sempre queste funzioni invece di riscrivere filtri e ordinamenti nelle pagine.

Gli schemi frontmatter sono in [`src/lib/schemas.ts`](src/lib/schemas.ts) e vengono validati con Zod in fase di build: un campo mancante fa fallire la build invece di produrre una pagina rotta.
