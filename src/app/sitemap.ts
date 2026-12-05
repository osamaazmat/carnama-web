import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';
import { getFuelPrices, listAllPosts } from '@/lib/website';

export const revalidate = 60;

function asDate(value: string | null | undefined): Date | null {
  if (!value) return null;
  const date = new Date(value.length === 10 ? `${value}T00:00:00+05:00` : value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function latest(dates: Array<Date | null>, fallback: Date) {
  const valid = dates.filter((date): date is Date => date instanceof Date);
  if (!valid.length) return fallback;
  return new Date(Math.max(...valid.map((date) => date.getTime())));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const published = new Date('2026-12-05');
  const [posts, fuel] = await Promise.all([listAllPosts(), getFuelPrices(30)]);
  const postDates = posts.ok
    ? posts.data.map((post) => asDate(post.updatedAt) ?? asDate(post.publishedAt))
    : [];
  const postsUpdated = latest(postDates, published);
  const fuelUpdated =
    (fuel.ok && (asDate(fuel.data.updatedAt) ?? asDate(fuel.data.asOf))) || published;

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: latest([postsUpdated, fuelUpdated], published),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/get`,
      lastModified: published,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/posts`,
      lastModified: postsUpdated,
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/fuel-prices`,
      lastModified: fuelUpdated,
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: published,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: published,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  if (!posts.ok) return staticPages;

  const postPages: MetadataRoute.Sitemap = posts.data.map((post) => ({
    url: `${SITE_URL}/posts/${post.slug}`,
    lastModified: asDate(post.updatedAt) ?? asDate(post.publishedAt) ?? published,
    changeFrequency: 'weekly',
    priority: 0.6,
  }));

  return [...staticPages, ...postPages];
}
