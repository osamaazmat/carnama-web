import type { Metadata } from 'next';
import { breadcrumbJsonLd, Breadcrumbs } from '@/components/Breadcrumbs';
import { TrackedLink } from '@/components/TrackedLink';
import Footer from '@/components/Footer';
import { JsonLd } from '@/components/JsonLd';
import { FeaturedPost, PostCard } from '@/components/posts/PostCards';
import { pageMetadata, SITE_URL } from '@/lib/site';
import { listAllPosts, splitFeatured, type PostSummary } from '@/lib/website';

export const revalidate = 60;

export const metadata: Metadata = pageMetadata({
  title: 'Posts',
  description: 'Notes from Carnama on vehicles, fuel, and workshops in Pakistan.',
  path: '/posts',
});

export default async function PostsPage() {
  const result = await listAllPosts();
  const posts = result.ok ? result.data : null;
  const split = posts ? splitFeatured(posts) : null;

  return (
    <div className="page-fade">
      <section>
        <div className="site-wrap py-16 sm:py-24">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Posts', href: '/posts' },
            ]}
          />
          <p className="section-label mt-6">Carnama</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Posts
          </h1>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-text-secondary">
            How the official fuel board works, what to keep on a vehicle, and
            notes for owners and workshops.
          </p>

          {!posts ? (
            <p className="mt-12 max-w-xl text-[16px] leading-relaxed text-text-secondary">
              Posts are unavailable right now. Try again in a minute.
            </p>
          ) : posts.length === 0 ? (
            <p className="mt-12 text-[16px] text-text-secondary">
              Nothing published yet.
            </p>
          ) : (
            <div className="mt-12 space-y-8">
              {split?.featured ? (
                <FeaturedPost post={split.featured} placement="posts_featured" />
              ) : null}
              {split && split.rest.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {split.rest.map((post) => (
                    <PostCard key={post.slug} post={post} placement="posts_list" />
                  ))}
                </div>
              ) : null}
            </div>
          )}

          <p className="mt-10 text-[14px] text-text-muted">
            <TrackedLink
              href="/fuel-prices"
              className="underline underline-offset-4 hover:text-text"
              event="nav_click"
              params={{ location: 'posts', label: 'Official fuel prices', destination: '/fuel-prices' }}
            >
              Official fuel prices
            </TrackedLink>
          </p>
        </div>
      </section>
      {posts ? <JsonLd data={postsJsonLd(posts)} /> : null}
      <Footer />
    </div>
  );
}

function postsJsonLd(posts: PostSummary[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbJsonLd([
        { label: 'Home', href: '/' },
        { label: 'Posts', href: '/posts' },
      ]),
      {
        '@type': 'Blog',
        '@id': `${SITE_URL}/posts#blog`,
        name: 'Carnama posts',
        description: 'Notes from Carnama on vehicles, fuel, and workshops in Pakistan.',
        url: `${SITE_URL}/posts`,
        inLanguage: 'en',
        publisher: { '@id': `${SITE_URL}/#organization` },
        blogPost: posts.map((post) => ({
          '@type': 'BlogPosting',
          headline: post.title,
          url: `${SITE_URL}/posts/${post.slug}`,
          ...(post.publishedAt ? { datePublished: post.publishedAt } : {}),
          ...(post.updatedAt ? { dateModified: post.updatedAt } : {}),
          ...(post.featureImage ? { image: post.featureImage.url } : {}),
        })),
      },
    ],
  };
}
