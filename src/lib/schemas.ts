import { z } from 'zod';

export const blogSchema = z.object({
  title: z.string(),
  description: z.string(),
  publishDate: z.coerce.date(),
  readTime: z.string(),
  tags: z.array(z.string()),
  draft: z.boolean().default(false),
});

export const projectSchema = z.object({
  title: z.string(),
  description: z.string(),
  coverImage: z.string().optional(),
  tags: z.array(z.string()),
  repoUrl: z.string().url().optional(),
  liveUrl: z.string().url().optional(),
  publishDate: z.coerce.date(),
  featured: z.boolean().default(false),
});

export type BlogMeta = z.infer<typeof blogSchema>;
export type ProjectMeta = z.infer<typeof projectSchema>;
