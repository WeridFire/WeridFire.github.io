import PageContainer from './PageContainer';

interface ListLayoutProps {
  title: string;
  countLabel: string;
  /** Paragrafo opzionale sotto il titolo. ReactNode, non string: può contenere link. */
  intro?: React.ReactNode;
  children: React.ReactNode;
}

export default function ListLayout({ title, countLabel, intro, children }: ListLayoutProps) {
  return (
    <PageContainer>
      <div className="mb-10 flex flex-col gap-2">
        <h1 className="display text-3xl text-ink sm:text-4xl">{title}</h1>
        <p className="eyebrow">{countLabel}</p>
        {intro && <p className="mt-2 text-sm leading-relaxed text-muted">{intro}</p>}
      </div>
      {children}
    </PageContainer>
  );
}
