import type { Metadata } from 'next';
import PostCard from '@/components/ui/PostCard';
import ListLayout from '@/components/layout/ListLayout';
import { getPosts } from '@/lib/content';
import { alternates, getDictionary, plural, toLocale } from '@/i18n';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = toLocale((await params).lang);
  const t = getDictionary(lang);
  return {
    title: t.meta.blogTitle,
    description: t.meta.blogDescription,
    alternates: alternates(lang, '/blog'),
  };
}

export default async function BlogPage({ params }: { params: Promise<{ lang: string }> }) {
  const lang = toLocale((await params).lang);
  const t = getDictionary(lang);
  const posts = getPosts(lang);

  return (
    <ListLayout title={t.blog.title} countLabel={plural(posts.length, t.blog.count)}>
      {posts.length > 0 ? (
        <div className="flex flex-col gap-4">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} lang={lang} />
          ))}
        </div>
      ) : (
        <p className="py-20 text-center text-sm text-faint">{t.blog.empty}</p>
      )}
    </ListLayout>
  );
}
