import type { Metadata } from 'next';
import ArticleLayout from '@/components/layout/ArticleLayout';
import Mdx from '@/lib/mdx';
import { getPost, getPosts } from '@/lib/content';
import { alternates, getDictionary, toLocale } from '@/i18n';

export function generateStaticParams({ params }: { params: { lang: string } }) {
  return getPosts(toLocale(params.lang)).map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang: langParam, slug } = await params;
  const lang = toLocale(langParam);
  const post = getPost(lang, slug);
  return {
    title: post.title,
    description: post.description,
    alternates: alternates(lang, `/blog/${slug}`),
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang: langParam, slug } = await params;
  const lang = toLocale(langParam);
  const t = getDictionary(lang);
  const post = getPost(lang, slug);

  return (
    <ArticleLayout
      lang={lang}
      title={post.title}
      description={post.description}
      publishDate={post.publishDate}
      tags={post.tags}
      readTime={post.readTime}
      backHref="/blog"
      backLabel={t.blog.back}
      fallbackFrom={post.isFallback ? post.locale : undefined}
    >
      <Mdx source={post.raw} lang={lang} />
    </ArticleLayout>
  );
}
