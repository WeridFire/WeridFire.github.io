import Link from 'next/link';
import Tag from './Tag';
import { externalLinkProps } from '@/lib/links';
import { getDictionary, localePath, type Locale } from '@/i18n';
import type { Project } from '@/lib/content';

const linkClasses =
  'text-xs text-faint transition-colors duration-150 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

export default function ProjectCard({ project, lang }: { project: Project; lang: Locale }) {
  const t = getDictionary(lang);

  return (
    <div className="group card-surface card-hover relative flex h-full min-w-0 flex-col gap-4 p-5 focus-within:border-line-strong sm:p-6">
      {/* Stretched link covering the card; repo/live links sit above via z-10 */}
      <Link
        href={localePath(lang, `/projects/${project.slug}`)}
        className="absolute inset-0 rounded-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        aria-label={project.title}
      />

      <div className="flex items-start justify-between gap-3">
        <h2 className="min-w-0 text-base leading-snug font-bold tracking-tight text-ink">
          {project.title}
        </h2>
        {project.featured && (
          <span className="shrink-0 rounded-full bg-accent-soft px-2 py-0.5 text-xs font-medium text-accent">
            {t.projects.featured}
          </span>
        )}
      </div>

      <p className="line-clamp-3 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>

      <div className="relative z-10 flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 3).map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
        <div className="flex shrink-0 items-center gap-3">
          {project.repoUrl && (
            <a href={project.repoUrl} {...externalLinkProps(project.repoUrl)} className={linkClasses}>
              {t.projects.repo}
            </a>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} {...externalLinkProps(project.liveUrl)} className={linkClasses}>
              {t.projects.live}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
