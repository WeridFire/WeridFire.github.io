import type { Metadata } from 'next';
import ArticleLayout from '@/components/layout/ArticleLayout';
import Button from '@/components/ui/Button';
import Mdx from '@/lib/mdx';
import { getProject, getProjects } from '@/lib/content';
import { alternates, getDictionary, toLocale } from '@/i18n';

export function generateStaticParams({ params }: { params: { lang: string } }) {
  return getProjects(toLocale(params.lang)).map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang: langParam, slug } = await params;
  const lang = toLocale(langParam);
  const project = getProject(lang, slug);
  return {
    title: project.title,
    description: project.description,
    alternates: alternates(lang, `/projects/${slug}`),
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang: langParam, slug } = await params;
  const lang = toLocale(langParam);
  const t = getDictionary(lang);
  const project = getProject(lang, slug);

  const actions =
    project.repoUrl || project.liveUrl ? (
      <>
        {project.repoUrl && (
          <Button href={project.repoUrl} variant="outline">
            {t.projects.sourceCode}
          </Button>
        )}
        {project.liveUrl && (
          <Button href={project.liveUrl} variant="primary">
            {t.projects.viewLive}
          </Button>
        )}
      </>
    ) : undefined;

  return (
    <ArticleLayout
      lang={lang}
      title={project.title}
      description={project.description}
      publishDate={project.publishDate}
      dateOptions={{ month: 'long', year: 'numeric' }}
      tags={project.tags}
      actions={actions}
      backHref="/projects"
      backLabel={t.projects.back}
      fallbackFrom={project.isFallback ? project.locale : undefined}
    >
      <Mdx source={project.raw} lang={lang} />
    </ArticleLayout>
  );
}
