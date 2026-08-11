import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { type ZodTypeAny, type z } from 'zod';
import { blogSchema, projectSchema } from './schemas';
import { locales, defaultLocale, type Locale } from '@/i18n/config';

const CONTENT_DIR = path.join(process.cwd(), 'src', 'content');

/**
 * Una collection vive in `src/content/<lingua>/<nome>/`. Gli slug sono condivisi
 * tra le lingue: se manca la traduzione, l'item viene servito nella lingua
 * disponibile e marcato `isFallback` perché la pagina possa avvisare il lettore.
 */
function defineCollection<Schema extends ZodTypeAny>(name: string, schema: Schema) {
  type Meta = z.infer<Schema>;
  type Item = Meta & { slug: string; raw: string; locale: Locale; isFallback: boolean };

  const dirFor = (lang: Locale) => path.join(CONTENT_DIR, lang, name);

  function slugsIn(lang: Locale): string[] {
    const dir = dirFor(lang);
    if (!fs.existsSync(dir)) return [];
    return fs
      .readdirSync(dir)
      .filter((file) => file.endsWith('.mdx'))
      .map((file) => file.replace(/\.mdx$/, ''));
  }

  function read(lang: Locale, slug: string): Item | null {
    const file = path.join(dirFor(lang), `${slug}.mdx`);
    if (!fs.existsSync(file)) return null;
    const { data, content } = matter(fs.readFileSync(file, 'utf-8'));
    return { ...(schema.parse(data) as Meta), slug, raw: content, locale: lang, isFallback: false };
  }

  function getSlugs(): string[] {
    return [...new Set(locales.flatMap(slugsIn))].sort();
  }

  /** Ordine di ricerca: lingua richiesta → lingua di default → qualsiasi altra. */
  function getBySlug(lang: Locale, slug: string): Item {
    const exact = read(lang, slug);
    if (exact) return exact;

    for (const fallback of [defaultLocale, ...locales]) {
      const item = read(fallback, slug);
      if (item) return { ...item, isFallback: true };
    }

    throw new Error(`Contenuto "${name}/${slug}" non trovato in nessuna lingua`);
  }

  function getAll(lang: Locale): Item[] {
    return getSlugs().map((slug) => getBySlug(lang, slug));
  }

  return { getSlugs, getAll, getBySlug };
}

const blog = defineCollection('blog', blogSchema);
const projects = defineCollection('projects', projectSchema);

export type Post = ReturnType<typeof blog.getBySlug>;
export type Project = ReturnType<typeof projects.getBySlug>;

const byNewest = (a: { publishDate: Date }, b: { publishDate: Date }) =>
  b.publishDate.valueOf() - a.publishDate.valueOf();

/** Post pubblicati, dal più recente. Unico punto in cui vive questo ordinamento. */
export function getPosts(lang: Locale): Post[] {
  return blog
    .getAll(lang)
    .filter((post) => !post.draft)
    .sort(byNewest);
}

export function getPost(lang: Locale, slug: string): Post {
  return blog.getBySlug(lang, slug);
}

/** Progetti in evidenza prima, poi dal più recente. */
export function getProjects(lang: Locale): Project[] {
  return projects.getAll(lang).sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return byNewest(a, b);
  });
}

export function getProject(lang: Locale, slug: string): Project {
  return projects.getBySlug(lang, slug);
}
