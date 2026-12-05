import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import Footer from '@/components/Footer';
import { ContentUnavailable } from '@/components/ContentUnavailable';
import { PostArticle } from '@/components/posts/PostArticle';
import { pageMetadata } from '@/lib/site';
import { previewPost } from '@/lib/website';

export const dynamic = 'force-dynamic';

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

type Params = { slug: string };

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  if (!SLUG.test(params.slug) || params.slug.length > 80) {
    return pageMetadata({ title: 'Preview', path: '/posts', canonical: false, noindex: true });
  }
  const result = await previewPost(params.slug);
  if (!result.ok) {
    return pageMetadata({ title: 'Preview', path: '/posts', canonical: false, noindex: true });
  }
  const { post, canonicalSlug, status } = result.data;
  const live = status === 'published';
  return pageMetadata({
    title: `Preview: ${post.title}`,
    description: post.shortDescription || undefined,
    path: live ? `/posts/${canonicalSlug}` : `/posts/${canonicalSlug}/preview`,
    canonical: live,
    noindex: true,
    image: post.featureImage
      ? {
          url: post.featureImage.url,
          alt: post.featureImage.alt || post.title,
          width: post.featureImage.width,
          height: post.featureImage.height,
        }
      : undefined,
  });
}

export default async function PostPreviewPage({ params }: { params: Params }) {
  if (!SLUG.test(params.slug) || params.slug.length > 80) notFound();

  const result = await previewPost(params.slug);
  if (!result.ok) {
    if (result.status === 404 || result.status === 400) notFound();
    return (
      <>
        <ContentUnavailable
          title="This preview is unavailable"
          body="The site could not load it just now. Try again in a minute."
        />
        <Footer />
      </>
    );
  }

  if (result.data.redirected && result.data.canonicalSlug !== params.slug) {
    permanentRedirect(`/posts/${result.data.canonicalSlug}/preview`);
  }

  return (
    <>
      <PostArticle post={result.data.post} previewStatus={result.data.status} />
      <Footer />
    </>
  );
}
