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

/** Keep snippets in the range search engines display. */
export function clipDescription(value: string, max = 160) {
  const clean = value.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const space = cut.lastIndexOf(' ');
  const trimmed = (space > 80 ? cut.slice(0, space) : cut).trimEnd();
  return `${trimmed}…`;
}

const indexRobots: Metadata['robots'] = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },
};

const noindexRobots: Metadata['robots'] = {
  index: false,
  follow: false,
  nocache: true,
  googleBot: {
    index: false,
    follow: false,
    noimageindex: true,
  },
};

export function pageMetadata({
  title,
  description,
  path,
  noindex = false,
  canonical = true,
  image,
  article,
}: {
  title?: string;
  description?: string;
  path: string;
  noindex?: boolean;
  /** Set false for private previews that have no public URL yet. */
  canonical?: boolean;
  image?: { url: string; width?: number | null; height?: number | null; alt: string };
  article?: {
    publishedTime?: string | null;
    modifiedTime?: string | null;
    authors?: string[];
  };
}): Metadata {
  const ogImage = image?.url
    ? [
        {
          url: image.url,
          alt: image.alt,
          ...(image.width ? { width: image.width } : {}),
          ...(image.height ? { height: image.height } : {}),
        },
      ]
    : [shareImage];
  const socialTitle = title ? `${title} | ${SITE_NAME}` : HOME_TITLE;
  const socialDescription = clipDescription(description ?? SITE_DESCRIPTION);
  const shared = {
    url: path,
    siteName: SITE_NAME,
    locale: 'en_PK',
    title: socialTitle,
    description: socialDescription,
    images: ogImage,
  };

  return {
    ...(title ? { title } : {}),
    description: socialDescription,
    ...(canonical ? { alternates: { canonical: path } } : {}),
    robots: noindex ? noindexRobots : indexRobots,
    openGraph: article
      ? {
          ...shared,
          type: 'article',
          ...(article.publishedTime ? { publishedTime: article.publishedTime } : {}),
          ...(article.modifiedTime ? { modifiedTime: article.modifiedTime } : {}),
          ...(article.authors?.length ? { authors: article.authors } : {}),
        }
      : { ...shared, type: 'website' },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description: socialDescription,
      images: [ogImage[0].url],
    },
  };
}
