import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Analytics } from '@/components/Analytics';
import { PLAY_STORE_URL } from '@/lib/download';
import {
  HOME_TITLE,
  shareImage,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from '@/lib/site';
import './globals.css';

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/images/carnama-logo.svg`,
      image: `${SITE_URL}/images/og.jpg`,
      email: 'support@carnama.app',
      areaServed: {
        '@type': 'Country',
        name: 'Pakistan',
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      inLanguage: 'en',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'MobileApplication',
      name: SITE_NAME,
      operatingSystem: 'Android',
      applicationCategory: 'UtilitiesApplication',
      url: `${SITE_URL}/get`,
      installUrl: PLAY_STORE_URL,
      description: SITE_DESCRIPTION,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'PKR',
      },
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    siteName: SITE_NAME,
    locale: 'en_PK',
    type: 'website',
    images: [shareImage],
  },
  twitter: {
    card: 'summary_large_image',
    images: [shareImage.url],
  },
  icons: {
    icon: [
      {
        url: '/images/favicon-search.png',
        type: 'image/png',
        sizes: '192x192',
      },
      {
        url: '/images/carnama-icon.svg',
        type: 'image/svg+xml',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/images/carnama-icon-dark.svg',
        type: 'image/svg+xml',
        media: '(prefers-color-scheme: dark)',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans text-text antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
          }}
        />
        <Suspense fallback={null}>
          <Analytics />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
