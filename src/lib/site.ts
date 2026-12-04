import type { Metadata } from 'next';

export const SITE_URL = 'https://carnama.app';
export const SITE_NAME = 'Carnama';
export const SITE_DESCRIPTION =
  'Carnama is the digital vehicle passport for owners and workshops in Pakistan. Keep verified service history, track fuel and spend, find a workshop, and pass the vehicle on without losing the file.';

/** Used as the homepage title. Child pages use `title.template` in the root layout. */
export const HOME_TITLE = 'Carnama — Vehicle history for Pakistan';

export const shareImage = {
  url: '/images/og.jpg',
  width: 1200,
  height: 630,
  alt: 'Carnama. Your vehicle. Its entire story.',
} as const;

export function pageMetadata({
  title,
  description,
  path,
  noindex = false,
}: {
  title?: string;
  description?: string;
  path: string;
  noindex?: boolean;
}): Metadata {
  return {
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    alternates: { canonical: path },
    openGraph: {
      url: path,
      siteName: SITE_NAME,
      type: 'website',
      images: [shareImage],
    },
    twitter: {
      card: 'summary_large_image',
      images: [shareImage.url],
    },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
}
