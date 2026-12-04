import type { Metadata, Viewport } from 'next';
import PrivacyPolicyContent from '@/components/PrivacyPolicyContent';
import { pageMetadata } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Privacy Policy',
  description:
    'How Carnama collects, uses, shares, and stores information, and how to delete your Carnama account.',
  path: '/privacy',
  noindex: true,
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function AppPrivacyPolicyPage() {
  return (
    <main className="legal-embed min-h-screen">
      <PrivacyPolicyContent embedded />
    </main>
  );
}
