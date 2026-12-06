import type { Metadata } from 'next';
import { NotFoundView } from '@/components/Analytics';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { TrackedLink } from '@/components/TrackedLink';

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
      <NotFoundView />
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
              <TrackedLink
                href="/"
                className="btn-primary"
                event="nav_click"
                params={{ location: 'not_found', label: 'Home', destination: '/' }}
              >
                Home
              </TrackedLink>
              <TrackedLink
                href="/posts"
                className="btn-ghost"
                event="nav_click"
                params={{ location: 'not_found', label: 'Posts', destination: '/posts' }}
              >
                Posts
              </TrackedLink>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
