import type { Metadata } from 'next';
import Link from 'next/link';
import Footer from '@/components/Footer';
import Header from '@/components/Header';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="page-fade">
        <section>
          <div className="site-wrap py-20 sm:py-28">
            <p className="section-label">404</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight">
              This page is not available
            </h1>
            <p className="mt-4 max-w-md text-[17px] leading-relaxed text-text-secondary">
              The link may be old, or the post is still a draft.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/" className="btn-primary">
                Home
              </Link>
              <Link href="/posts" className="btn-ghost">
                Posts
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
