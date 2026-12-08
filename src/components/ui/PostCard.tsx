import Link from 'next/link';
import Tag from './Tag';
import { formatDate } from '@/lib/format';
import { localePath, type Locale } from '@/i18n';
import type { Post } from '@/lib/content';

export default function PostCard({ post, lang }: { post: Post; lang: Locale }) {
  return (
    <Link
      href={localePath(lang, `/blog/${post.slug}`)}
      className="group card-surface card-hover flex h-full min-w-0 flex-col gap-3 p-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <span className="eyebrow">{formatDate(post.publishDate, lang)}</span>
        <span className="text-xs text-faint">{post.readTime}</span>
      </div>

      <h2 className="text-lg leading-snug font-bold tracking-tight text-ink">{post.title}</h2>

      <p className="line-clamp-2 text-sm leading-relaxed text-muted">{post.description}</p>

      <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {post.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
        <span
          aria-hidden
          className="shrink-0 -translate-x-1 text-sm text-faint opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:text-accent group-hover:opacity-100"
        >
          →
        </span>
      </div>
    </Link>
  );
}
