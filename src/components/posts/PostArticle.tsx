import { Breadcrumbs, type Crumb } from '@/components/Breadcrumbs';
import { formatDate, formatDateTime, wasUpdated } from '@/lib/dates';
import type { Post } from '@/lib/website';
import { Markdown } from './Markdown';

const previewCopy: Record<string, string> = {
  draft: 'Draft preview. This post is not on the public site.',
  scheduled: 'Scheduled preview. This post stays private until its publish time.',
  published: 'Preview of the published post.',
};

export function PreviewBanner({ status }: { status: string }) {
  const detail = previewCopy[status] ?? 'Preview. This page is not indexed.';
  const label = status.charAt(0).toUpperCase() + status.slice(1);
  return (
    <div className="border-b border-border-subtle bg-[var(--warning-bg)]">
      <div className="site-wrap flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:gap-3">
        <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-warning">
          Preview · {label}
        </p>
        <p className="text-[14px] text-text-secondary">{detail}</p>
      </div>
    </div>
  );
}

export function PostArticle({
  post,
  previewStatus,
}: {
  post: Post;
  previewStatus?: string;
}) {
  const published = formatDate(post.publishedAt);
  const updated = wasUpdated(post.publishedAt, post.updatedAt)
    ? formatDateTime(post.updatedAt)
    : null;
  const crumbs: Crumb[] = [
    { label: 'Home', href: '/' },
    { label: 'Posts', href: '/posts' },
    {
      label: post.title,
      href: previewStatus ? `/posts/${post.slug}/preview` : `/posts/${post.slug}`,
    },
  ];

  return (
    <article className="page-fade">
      {previewStatus ? <PreviewBanner status={previewStatus} /> : null}
      <div className="site-wrap max-w-3xl py-14 sm:py-20">
        <Breadcrumbs items={crumbs} />
        <p className="section-label mt-6">Post</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
          {post.title}
        </h1>
        {post.shortDescription ? (
          <p className="mt-5 text-[18px] leading-relaxed text-text-secondary">
            {post.shortDescription}
          </p>
        ) : null}
        <p className="mt-5 text-[14px] text-text-muted">
          {published ? <time dateTime={post.publishedAt ?? undefined}>{published}</time> : 'Not dated yet'}
          {post.authorName ? ` · ${post.authorName}` : ''}
          {updated ? (
            <>
              {' · Updated '}
              <time dateTime={post.updatedAt ?? undefined}>{updated}</time>
            </>
          ) : null}
        </p>
        {post.featureImage ? (
          <img
            src={post.featureImage.url}
            alt={post.featureImage.alt.trim() || post.title}
            width={post.featureImage.width ?? undefined}
            height={post.featureImage.height ?? undefined}
            className="mt-8 w-full rounded-2xl"
          />
        ) : null}
        <div className="mt-10">
          <Markdown source={post.body} />
        </div>
      </div>
    </article>
  );
}
