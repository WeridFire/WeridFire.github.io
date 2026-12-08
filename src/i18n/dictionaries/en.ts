import type { Dictionary } from './it';

export const en: Dictionary = {
  meta: {
    name: 'Filippo Maretti',
    description: 'Portfolio of Filippo Maretti, engineer.',
    blogTitle: 'Blog',
    blogDescription: 'Writing about web development, design and tools.',
    projectsTitle: 'Projects',
    projectsDescription: 'Personal projects and selected work.',
    aboutTitle: 'About',
    aboutDescription: 'Who I am, what I do, what I have built.',
    notFoundTitle: 'Page not found',
  },

  nav: {
    projects: 'Projects',
    blog: 'Blog',
    about: 'About',
  },

  hero: {
    greeting: "Hi, I'm",
    name: 'Filippo.',
    tagline: 'Startupper, Engineer and AI enthusiast.',
    ctaProjects: 'See the projects',
    ctaBlog: 'Read the blog →',
  },

  bento: {
    latestPost: 'Latest post',
    project: 'Project',
    about: 'About me',
    stack: 'Stack',
    contacts: 'Contact',
    noPosts: 'No posts yet.',
    noProjects: 'No projects yet.',
    profileMeta: '23 years old · Milan, Italy',
    profileBio:
      'Founding and lead engineer @ SceneSnap: backend, cloud and AI for 50k+ platform users. MSc in AI between Politecnico di Milano and KTH Stockholm. Hackathon enjoyer, from Modigliana but reachable anywhere.',

    scenesnap: 'Working on',

    github: {
      label: 'GitHub activity',
      total: '{n} contributions in the last year',
      loading: 'Loading GitHub activity',
      less: 'Less',
      more: 'More',
      error: 'Activity unavailable.',
      retry: 'Retry',
    },

    stats: {
      label: 'By the numbers',
      students: 'users reached by my projects',
    },

    clock: {
      label: 'Local time',
      cities: 'Milan · Stockholm',
    },
  },

  home: {
    projectsEyebrow: 'Selected',
    projectsTitle: 'Projects',
    projectsLink: 'All projects',
    postsEyebrow: 'Writing',
    postsTitle: 'From the blog',
    postsLink: 'All posts',
  },

  blog: {
    title: 'Blog',
    count: { one: '{n} post', other: '{n} posts' },
    empty: 'No posts yet. Check back soon.',
    back: 'All posts',
  },

  projects: {
    title: 'Projects',
    intro:
      'These are only the projects I felt like writing an article about. You can find all the others on my {github}.',
    introGithub: 'GitHub',
    count: { one: '{n} project', other: '{n} projects' },
    empty: 'No projects yet. Check back soon.',
    back: 'All projects',
    featured: 'Featured',
    repo: 'Repo',
    live: 'Live ↗',
    sourceCode: 'Source code ↗',
    viewLive: 'View live ↗',
  },

  about: {
    name: 'Filippo Maretti',
    role: 'Founding & Lead Engineer · Milan, Italy',
    introTitle: 'Who I am',
    intro: [
      'I am founding and lead engineer at SceneSnap, an AI-powered education platform with more than 50,000 users. My work is backend and infrastructure: conversational agents, recommendation systems and cloud architectures built to hold tens of thousands of concurrent users.',
      'Alongside that I am studying Artificial Intelligence in a double-degree MSc between Politecnico di Milano and KTH Stockholm, on a “Roberto Rocca” scholarship. Before that, a BSc in Computer Engineering at Politecnico di Milano.',
    ],
    experienceTitle: 'Experience',
    experience: [
      {
        role: 'Founding & Lead Engineer',
        place: 'SceneSnap · Milan',
        period: 'Mar 2025 → present',
        notes: [
          'AI education platform with 50k+ users.',
        ],
        stack: 'Temporal · AWS · Cloudflare · FastAPI · PostgreSQL · Python · React · TypeScript',
      },
    ],
    educationTitle: 'Education',
    education: [
      {
        role: 'MSc in Computer Science — Artificial Intelligence',
        place: 'Politecnico di Milano & KTH Royal Institute of Technology · Milan–Stockholm',
        period: 'Sep 2025 → Jan 2028',
        notes: [
          'Double degree in a highly selective joint programme: full academic requirements at both institutions.',
          '“Roberto Rocca” full tuition scholarship.',
        ],
      },
      {
        role: 'BSc in Computer Science and Engineering',
        place: 'Politecnico di Milano',
        period: 'Sep 2022 → Jul 2025',
        notes: [
          '“Migliori Matricole 2022-2023” scholarship, awarded to the best freshmen of the university.',
          'BEST association (Board of European Students of Technology).',
        ],
      },
    ],
    skillsTitle: 'Skills',
    skills: [
      { label: 'Backend & data', value: 'Python, FastAPI, PostgreSQL, MongoDB, Temporal' },
      { label: 'Cloud & infra', value: 'AWS, Cloudflare, Git' },
      { label: 'Frontend', value: 'React, TypeScript' },
      { label: 'Systems', value: 'C, C++' },
      { label: 'Languages', value: 'Native Italian · English C1 (Cambridge)' },
      { label: 'Interests', value: 'Hackathons, waterpolo, travelling, reading' },
    ],
    ctaProjects: 'See the projects',
    ctaBlog: 'Read the blog →',
  },

  footer: {
    copyright: '© {year} Filippo Maretti — Milan, Italy',
  },

  a11y: {
    toLightTheme: 'Switch to light theme',
    toDarkTheme: 'Switch to dark theme',
    switchLanguage: 'Change language',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
  },

  figure: {
    title: 'Chart in full screen',
    expand: 'Open the chart full screen',
    close: 'Close',
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    reset: 'Reset zoom',
    hint: 'Drag to pan · wheel or pinch to zoom · Esc to close',
  },

  fallback: {
    notice: 'This content is not available in English yet: you are reading the {language} version.',
  },

  notFound: {
    title: 'Page not found',
    description: 'The page you are looking for does not exist or has been moved.',
    back: 'Back to home',
  },
};
