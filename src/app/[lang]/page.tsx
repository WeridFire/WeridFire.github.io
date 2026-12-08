import BentoGrid from '@/components/bento/BentoGrid';
import HeroCard from '@/components/bento/HeroCard';
import LatestPostCard from '@/components/bento/LatestPostCard';
import LatestProjectCard from '@/components/bento/LatestProjectCard';
import AboutCard from '@/components/bento/AboutCard';
import GithubGraphCard from '@/components/bento/GithubGraphCard';
import StatsCard from '@/components/bento/StatsCard';
import ClockCard from '@/components/bento/ClockCard';
import StackCard from '@/components/bento/StackCard';
import SceneSnapCard from '@/components/bento/SceneSnapCard';
import ContactCard from '@/components/bento/ContactCard';
import FeaturedProjects from '@/components/home/FeaturedProjects';
import RecentPosts from '@/components/home/RecentPosts';
import { toLocale } from '@/i18n';

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const lang = toLocale((await params).lang);

  return (
    <main className="flex flex-col gap-16 pt-3 pb-4 sm:gap-28">
      {/* Da lg in giù le aree non contano più: l'ordine qui sotto è quello mobile.
          Su telefono si accoppiano stats/clock; da sm si accoppiano anche proj1/proj2 e stack/scene. */}
      <BentoGrid>
        <HeroCard lang={lang} />
        <LatestPostCard lang={lang} />
        <LatestProjectCard lang={lang} area="proj1" index={0} />
        <LatestProjectCard lang={lang} area="proj2" index={1} />
        <AboutCard lang={lang} />
        <GithubGraphCard lang={lang} />
        <StatsCard lang={lang} />
        <ClockCard lang={lang} />
        <StackCard lang={lang} />
        <SceneSnapCard lang={lang} />
        <ContactCard lang={lang} />
      </BentoGrid>

      <FeaturedProjects lang={lang} />
      <RecentPosts lang={lang} />
    </main>
  );
}
