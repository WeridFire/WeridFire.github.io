import SectionHeader from './SectionHeader';
import Reveal from '@/components/motion/Reveal';
import PostCard from '@/components/ui/PostCard';
import { getPosts } from '@/lib/content';
import { getDictionary, localePath, type Locale } from '@/i18n';

export default function RecentPosts({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  const posts = getPosts(lang).slice(0, 2);

  if (posts.length === 0) return null;

  return (
    <section className="mx-auto w-full max-w-page px-4 sm:px-6">
      <Reveal>
        <SectionHeader
          eyebrow={t.home.postsEyebrow}
          title={t.home.postsTitle}
          href={localePath(lang, '/blog')}
          linkLabel={t.home.postsLink}
        />
      </Reveal>

      <div className="grid gap-3 sm:grid-cols-2">
        {posts.map((post, i) => (
          <Reveal key={post.slug} delay={i * 0.08} className="h-full">
            <PostCard post={post} lang={lang} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
