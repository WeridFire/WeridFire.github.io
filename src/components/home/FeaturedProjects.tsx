import SectionHeader from './SectionHeader';
import Reveal from '@/components/motion/Reveal';
import ProjectCard from '@/components/ui/ProjectCard';
import { getProjects } from '@/lib/content';
import { getDictionary, localePath, type Locale } from '@/i18n';

export default function FeaturedProjects({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  const featured = getProjects(lang).slice(0, 3);

  if (featured.length === 0) return null;

  return (
    <section className="mx-auto w-full max-w-page px-4 sm:px-6">
      <Reveal>
        <SectionHeader
          eyebrow={t.home.projectsEyebrow}
          title={t.home.projectsTitle}
          href={localePath(lang, '/projects')}
          linkLabel={t.home.projectsLink}
        />
      </Reveal>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((project, i) => (
          <Reveal key={project.slug} delay={i * 0.08} className="h-full">
            <ProjectCard project={project} lang={lang} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
