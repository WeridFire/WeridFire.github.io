import type { Metadata } from 'next';
import ProjectCard from '@/components/ui/ProjectCard';
import ListLayout from '@/components/layout/ListLayout';
import { getProjects } from '@/lib/content';
import { siteConfig } from '@/lib/site';
import { alternates, getDictionary, plural, toLocale } from '@/i18n';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = toLocale((await params).lang);
  const t = getDictionary(lang);
  return {
    title: t.meta.projectsTitle,
    description: t.meta.projectsDescription,
    alternates: alternates(lang, '/projects'),
  };
}

export default async function ProjectsPage({ params }: { params: Promise<{ lang: string }> }) {
  const lang = toLocale((await params).lang);
  const t = getDictionary(lang);
  const projects = getProjects(lang);

  // `fill` restituisce una stringa: qui il segnaposto diventa un link, quindi la frase
  // va spezzata attorno a `{github}` e ricomposta in JSX.
  const [beforeLink, afterLink] = t.projects.intro.split('{github}');

  return (
    <ListLayout
      title={t.projects.title}
      countLabel={plural(projects.length, t.projects.count)}
      intro={
        <>
          {beforeLink}
          <a
            href={`https://github.com/${siteConfig.githubUser}`}
            target="_blank"
            rel="noreferrer"
            className="text-ink underline decoration-line-strong underline-offset-4 transition-colors duration-150 hover:decoration-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {t.projects.introGithub}
          </a>
          {afterLink}
        </>
      }
    >
      {projects.length > 0 ? (
        <div className="flex flex-col gap-4">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} lang={lang} />
          ))}
        </div>
      ) : (
        <p className="py-20 text-center text-sm text-faint">{t.projects.empty}</p>
      )}
    </ListLayout>
  );
}
