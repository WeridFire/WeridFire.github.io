import type { Metadata } from 'next';
import PageContainer from '@/components/layout/PageContainer';
import Avatar from '@/components/ui/Avatar';
import Button from '@/components/ui/Button';
import { alternates, getDictionary, localePath, toLocale } from '@/i18n';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = toLocale((await params).lang);
  const t = getDictionary(lang);
  return {
    title: t.meta.aboutTitle,
    description: t.meta.aboutDescription,
    alternates: alternates(lang, '/about'),
  };
}

interface EntryProps {
  role: string;
  place: string;
  period: string;
  notes: string[];
  /** Solo per l'esperienza: le tecnologie usate, in mono come il periodo. */
  stack?: string;
}

function Entry({ role, place, period, notes, stack }: EntryProps) {
  return (
    <div className="flex flex-col gap-2 border-l border-line pl-4 sm:pl-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-ink">{role}</p>
          <p className="text-sm text-muted">{place}</p>
        </div>
        <p className="shrink-0 font-mono text-xs text-faint">{period}</p>
      </div>
      {notes.length > 0 && (
        <ul className="flex flex-col gap-1.5">
          {notes.map((note) => (
            <li key={note} className="text-sm leading-relaxed text-muted">
              {note}
            </li>
          ))}
        </ul>
      )}
      {stack && <p className="font-mono text-xs leading-relaxed text-faint">{stack}</p>}
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-5">
      <h2 className="eyebrow">{title}</h2>
      {children}
    </section>
  );
}

export default async function AboutPage({ params }: { params: Promise<{ lang: string }> }) {
  const lang = toLocale((await params).lang);
  const t = getDictionary(lang);

  return (
    <PageContainer>
      <div className="flex flex-col gap-12">
        <div className="flex items-start gap-4 sm:gap-6">
          <Avatar src="/profilepic.jpg" alt={t.about.name} size="lg" />
          <div className="flex min-w-0 flex-col gap-1 pt-1 sm:pt-2">
            <h1 className="display text-2xl text-ink sm:text-3xl">{t.about.name}</h1>
            <p className="text-sm text-muted">{t.about.role}</p>
          </div>
        </div>

        <Section title={t.about.introTitle}>
          <div className="flex flex-col gap-4">
            {t.about.intro.map((paragraph) => (
              <p key={paragraph} className="text-base leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
          </div>
        </Section>

        <Section title={t.about.experienceTitle}>
          <div className="flex flex-col gap-6">
            {t.about.experience.map((entry) => (
              <Entry key={entry.place} {...entry} />
            ))}
          </div>
        </Section>

        <Section title={t.about.educationTitle}>
          <div className="flex flex-col gap-6">
            {t.about.education.map((entry) => (
              <Entry key={entry.role} {...entry} />
            ))}
          </div>
        </Section>

        <Section title={t.about.skillsTitle}>
          <dl className="flex flex-col gap-4">
            {t.about.skills.map((group) => (
              <div key={group.label} className="grid gap-1 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <dt className="font-mono text-xs text-faint">{group.label}</dt>
                <dd className="text-sm leading-relaxed text-muted">{group.value}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <div className="flex flex-wrap gap-3">
          <Button href={localePath(lang, '/projects')} variant="primary">
            {t.about.ctaProjects}
          </Button>
          <Button href={localePath(lang, '/blog')} variant="outline">
            {t.about.ctaBlog}
          </Button>
        </div>
      </div>
    </PageContainer>
  );
}
