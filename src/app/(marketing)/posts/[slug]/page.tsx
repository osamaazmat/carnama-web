import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { breadcrumbJsonLd } from '@/components/Breadcrumbs';
import { ContentUnavailable } from '@/components/ContentUnavailable';
import Footer from '@/components/Footer';
import { JsonLd } from '@/components/JsonLd';
import { PostArticle } from '@/components/posts/PostArticle';
import { pageMetadata, SITE_URL } from '@/lib/site';
import { getPost, type Post, type PostResponse } from '@/lib/website';

export const revalidate = 60;

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

type Params = { slug: string };

function imageOf(post: PostResponse['post']) {
  if (!post.featureImage) return undefined;
  return {
    url: post.featureImage.url,
    alt: post.featureImage.alt || post.title,
    width: post.featureImage.width,
    height: post.featureImage.height,
  };
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  if (!SLUG.test(params.slug) || params.slug.length > 80) {
    return pageMetadata({ title: 'Post', path: '/posts', canonical: false, noindex: true });
  }
  const result = await getPost(params.slug);
  if (!result.ok) {
    return pageMetadata({ title: 'Post', path: '/posts', canonical: false, noindex: true });
  }
  const { post, canonicalSlug } = result.data;
  return pageMetadata({
    title: post.title,
    description: post.shortDescription || undefined,
    path: `/posts/${canonicalSlug}`,
    image: imageOf(post),
    article: {
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt ?? post.publishedAt,
      authors: post.authorName ? [post.authorName] : undefined,
    },
  });
}

export default async function PostPage({ params }: { params: Params }) {
  if (!SLUG.test(params.slug) || params.slug.length > 80) notFound();

  const result = await getPost(params.slug);
  if (!result.ok) {
    if (result.status === 404 || result.status === 400) notFound();
    return (
      <>
        <ContentUnavailable
          title="This post is unavailable"
          body="The site could not load it just now. Try again in a minute."
        />
        <Footer />
      </>
    );
  }

  if (result.data.redirected && result.data.canonicalSlug !== params.slug) {
    permanentRedirect(`/posts/${result.data.canonicalSlug}`);
  }

  return (
    <>
      <JsonLd data={articleJsonLd(result.data.post)} />
      <PostArticle post={result.data.post} />
      <Footer />
    </>
  );
}

function articleJsonLd(post: Post) {
  const url = `${SITE_URL}/posts/${post.slug}`;
  const article: Record<string, unknown> = {
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    mainEntityOfPage: url,
    headline: post.title,
    inLanguage: 'en',
    author: post.authorName
      ? { '@type': 'Person', name: post.authorName }
      : { '@id': `${SITE_URL}/#organization` },
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
  if (post.shortDescription) article.description = post.shortDescription;
  if (post.publishedAt) article.datePublished = post.publishedAt;
  if (post.updatedAt || post.publishedAt) {
    article.dateModified = post.updatedAt ?? post.publishedAt;
  }
  if (post.featureImage) article.image = [post.featureImage.url];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbJsonLd([
        { label: 'Home', href: '/' },
        { label: 'Posts', href: '/posts' },
        { label: post.title, href: `/posts/${post.slug}` },
      ]),
      article,
    ],
  };
}
