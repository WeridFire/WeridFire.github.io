/**
 * Dizionario di riferimento. Definito senza `as const` di proposito: i valori
 * restano `string`, così `Dictionary` descrive la forma e non i letterali, e le
 * altre lingue possono essere tipizzate con `Dictionary` ottenendo il controllo
 * su chiavi mancanti o di troppo.
 */
export const it = {
  meta: {
    name: 'Filippo Maretti',
    description: 'Portfolio di Filippo Maretti, engineer.',
    blogTitle: 'Blog',
    blogDescription: 'Articoli su sviluppo web, design e strumenti.',
    projectsTitle: 'Progetti',
    projectsDescription: 'Progetti personali e lavori selezionati.',
    aboutTitle: 'About',
    aboutDescription: 'Chi sono, cosa faccio, cosa ho costruito.',
    notFoundTitle: 'Pagina non trovata',
  },

  nav: {
    projects: 'Progetti',
    blog: 'Blog',
    about: 'About',
  },

  hero: {
    greeting: 'Ciao, sono',
    name: 'Filippo.',
    tagline: "Startupper, Ingegnere e appassionato di AI",
    ctaProjects: 'Vedi i progetti',
    ctaBlog: 'Leggi il blog →',
  },

  bento: {
    latestPost: 'Ultimo post',
    project: 'Progetto',
    about: 'Chi sono',
    stack: 'Stack',
    contacts: 'Contatti',
    noPosts: 'Nessun post ancora.',
    noProjects: 'Nessun progetto ancora.',
    profileMeta: '23 anni · Milano, Italia',
    profileBio:
      'Founding e lead engineer @ SceneSnap: backend, cloud e AI per 50k+ utenti. Magistrale in AI tra Politecnico di Milano e KTH Stoccolma. Hackathon enjoyer, originario di Modigliana ma reperibile ovunque.',

    scenesnap: 'Al lavoro su',

    github: {
      label: 'Attività GitHub',
      total: '{n} contributi nell’ultimo anno',
      loading: 'Caricamento dell’attività GitHub',
      less: 'Meno',
      more: 'Più',
      error: 'Attività non disponibile.',
      retry: 'Riprova',
    },

    stats: {
      label: 'In numeri',
      students: 'utenti raggiunti da miei progetti',
    },

    clock: {
      label: 'Ora locale',
      cities: 'Milano · Stoccolma',
    },
  },

  home: {
    projectsEyebrow: 'Selezione',
    projectsTitle: 'Progetti',
    projectsLink: 'Tutti i progetti',
    postsEyebrow: 'Scritti',
    postsTitle: 'Dal blog',
    postsLink: 'Tutti gli articoli',
  },

  blog: {
    title: 'Blog',
    count: { one: '{n} articolo', other: '{n} articoli' },
    empty: 'Nessun articolo ancora. Torna presto.',
    back: 'Tutti i post',
  },

  projects: {
    title: 'Progetti',
    /** `{github}` viene sostituito da un link: vedi `app/[lang]/projects/page.tsx`. */
    intro:
      'Qui ci sono solo i progetti di cui ho voluto scrivere un articolo. Tutti gli altri li trovi sul mio {github}.',
    introGithub: 'GitHub',
    count: { one: '{n} progetto', other: '{n} progetti' },
    empty: 'Nessun progetto ancora. Torna presto.',
    back: 'Tutti i progetti',
    featured: 'In evidenza',
    repo: 'Repo',
    live: 'Live ↗',
    sourceCode: 'Codice sorgente ↗',
    viewLive: 'Vedi live ↗',
  },

  about: {
    name: 'Filippo Maretti',
    role: 'Founding & Lead Engineer · Milano, Italia',
    introTitle: 'Chi sono',
    intro: [
      'Sono founding e lead engineer di SceneSnap, una piattaforma educativa basata su AI con oltre 50.000 utenti. Mi occupo di backend e infrastruttura: agenti conversazionali, sistemi di raccomandazione e architetture cloud pensate per reggere decine di migliaia di utenti in contemporanea.',
      'In parallelo studio Intelligenza Artificiale in un doppio titolo magistrale tra il Politecnico di Milano e il KTH di Stoccolma, con borsa di studio “Roberto Rocca”. Prima ancora la triennale in Ingegneria Informatica al Politecnico.',
    ],
    experienceTitle: 'Esperienza',
    experience: [
      {
        role: 'Founding & Lead Engineer',
        place: 'SceneSnap · Milano',
        period: 'mar 2025 → oggi',
        notes: [
          'Piattaforma educativa AI con 50k+ utenti.',
        ],
        stack: 'Temporal · AWS · Cloudflare · FastAPI · PostgreSQL · Python · React · TypeScript',
      },
    ],
    educationTitle: 'Formazione',
    education: [
      {
        role: 'Magistrale in Computer Science — Artificial Intelligence',
        place: 'Politecnico di Milano & KTH Royal Institute of Technology · Milano–Stoccolma',
        period: 'set 2025 → gen 2028',
        notes: [
          'Doppio titolo in un programma congiunto altamente selettivo: requisiti accademici completi in entrambi gli atenei.',
          'Borsa di studio “Roberto Rocca” a copertura totale delle tasse universitarie.',
        ],
      },
      {
        role: 'Triennale in Ingegneria Informatica',
        place: 'Politecnico di Milano',
        period: 'set 2022 → lug 2025',
        notes: [
          'Premio “Migliori Matricole 2022-2023”, borsa destinata alle migliori matricole dell’ateneo.',
          'Associazione BEST (Board of European Students of Technology).',
        ],
      },
    ],
    skillsTitle: 'Competenze',
    skills: [
      { label: 'Backend & dati', value: 'Python, FastAPI, PostgreSQL, MongoDB, Temporal' },
      { label: 'Cloud & infra', value: 'AWS, Cloudflare, Git' },
      { label: 'Frontend', value: 'React, TypeScript' },
      { label: 'Sistemi', value: 'C, C++' },
      { label: 'Lingue', value: 'Italiano madrelingua · Inglese C1 (Cambridge)' },
      { label: 'Interessi', value: 'Hackathon, pallanuoto, viaggi, lettura' },
    ],
    ctaProjects: 'Vedi i progetti',
    ctaBlog: 'Leggi il blog →',
  },

  footer: {
    copyright: '© {year} Filippo Maretti — Milano, Italia',
  },

  a11y: {
    toLightTheme: 'Passa al tema chiaro',
    toDarkTheme: 'Passa al tema scuro',
    switchLanguage: 'Cambia lingua',
    openMenu: 'Apri il menu di navigazione',
    closeMenu: 'Chiudi il menu di navigazione',
  },

  /** Comandi del viewer che rende zoomabili i grafici degli articoli. */
  figure: {
    title: 'Grafico a schermo intero',
    expand: 'Apri il grafico a schermo intero',
    close: 'Chiudi',
    zoomIn: 'Ingrandisci',
    zoomOut: 'Riduci',
    reset: 'Reimposta lo zoom',
    hint: 'Trascina per spostarti · rotella o pizzico per lo zoom · Esc per chiudere',
  },

  fallback: {
    notice: 'Questo contenuto non è ancora disponibile in italiano: lo stai leggendo in {language}.',
  },

  notFound: {
    title: 'Pagina non trovata',
    description: 'La pagina che cerchi non esiste o è stata spostata.',
    back: 'Torna alla home',
  },
};

export type Dictionary = typeof it;
