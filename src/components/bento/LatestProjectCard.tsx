import BentoCard from './BentoCard';
import { Eyebrow, ArrowHint } from './CardParts';
import Tag from '@/components/ui/Tag';
import { getProjects } from '@/lib/content';
import { getDictionary, localePath, type Locale } from '@/i18n';
import type { BentoArea } from './BentoCard';

interface LatestProjectCardProps {
  lang: Locale;
  area: Extract<BentoArea, 'proj1' | 'proj2'>;
  index?: number;
}

export default function LatestProjectCard({ lang, area, index = 0 }: LatestProjectCardProps) {
  const t = getDictionary(lang);
  const project = getProjects(lang)[index];

  if (!project) {
    return (
      <BentoCard area={area}>
        <Eyebrow>{t.bento.project}</Eyebrow>
        <p className="mt-3 text-sm text-faint">{t.bento.noProjects}</p>
      </BentoCard>
    );
  }

  return (
    <BentoCard area={area} href={localePath(lang, `/projects/${project.slug}`)}>
      <div className="flex h-full flex-col justify-between gap-4">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-3">
            <Eyebrow>{t.bento.project}</Eyebrow>
            <ArrowHint />
          </div>
          <h2 className="text-base leading-snug font-bold tracking-tight text-ink">{project.title}</h2>
          <p className="line-clamp-3 text-sm leading-relaxed text-muted">{project.description}</p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 2).map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      </div>
    </BentoCard>
  );
}
