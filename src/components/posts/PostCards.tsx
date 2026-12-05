import Link from 'next/link';
import { formatDate } from '@/lib/dates';
import type { PostSummary } from '@/lib/website';

export function PostCard({ post }: { post: PostSummary }) {
  const date = formatDate(post.publishedAt);
  return (
    <Link
      href={`/posts/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface"
    >
      {post.featureImage ? (
        <img
          src={post.featureImage.url}
          alt={post.featureImage.alt.trim() || post.title}
          width={post.featureImage.width ?? undefined}
          height={post.featureImage.height ?? undefined}
          className="aspect-[16/9] w-full object-cover"
        />
      ) : (
        <div className="aspect-[16/9] w-full bg-surface-muted" aria-hidden="true" />
      )}
      <div className="flex flex-1 flex-col p-5">
        <h2 className="text-[18px] font-semibold tracking-tight group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
          {post.title}
        </h2>
        {post.shortDescription ? (
          <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-text-secondary">
            {post.shortDescription}
          </p>
        ) : null}
        <p className="mt-4 text-[13px] text-text-muted">
          {[date, post.authorName].filter(Boolean).join(' · ')}
        </p>
      </div>
    </Link>
  );
}

export function FeaturedPost({ post }: { post: PostSummary }) {
  const date = formatDate(post.publishedAt);
  return (
    <Link
      href={`/posts/${post.slug}`}
      className="group grid overflow-hidden rounded-2xl border border-border-subtle bg-surface lg:grid-cols-[1.15fr_0.85fr]"
    >
      {post.featureImage ? (
        <img
          src={post.featureImage.url}
          alt={post.featureImage.alt.trim() || post.title}
          width={post.featureImage.width ?? undefined}
          height={post.featureImage.height ?? undefined}
          className="aspect-[16/9] h-full w-full object-cover lg:aspect-auto lg:min-h-[280px]"
        />
      ) : (
        <div className="min-h-[180px] bg-surface-muted" aria-hidden="true" />
      )}
      <div className="flex flex-col justify-center p-6 sm:p-8">
        <p className="section-label">Featured</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4 sm:text-3xl">
          {post.title}
        </h2>
        {post.shortDescription ? (
          <p className="mt-3 text-[16px] leading-relaxed text-text-secondary">
            {post.shortDescription}
          </p>
        ) : null}
        <p className="mt-5 text-[14px] text-text-muted">
          {[date, post.authorName].filter(Boolean).join(' · ')}
        </p>
      </div>
    </Link>
  );
}
