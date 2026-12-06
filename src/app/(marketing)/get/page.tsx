import type { Metadata } from 'next';
import Footer from '@/components/Footer';
import { TrackedAnchor } from '@/components/TrackedLink';
import {
  APP_STORE_URL,
  IPHONE_BETA_URL,
  PLAY_STORE_URL,
} from '@/lib/download';
import { pageMetadata } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Get the app',
  description:
    'Download Carnama for Android on Google Play. iPhone is in App Store review — join the TestFlight beta while you wait.',
  path: '/get',
});

function PlayMark() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M4.5 3.3c-.3.3-.5.8-.5 1.4v14.6c0 .6.2 1.1.5 1.4l.1.1 8.2-8.2v-.2L4.6 3.2l-.1.1zm9.4 8.4 2.3-2.3-7.6-4.4 5.3 6.7zm2.9 1.7c.7-.4 1.2-1 1.2-1.7s-.5-1.3-1.2-1.7l-2.1 1.2 2.1 2.2zm-8.2 4.7 5.3-3-2.3-2.3-3 5.3z"
      />
    </svg>
  );
}

function AppleMark() {
  return (
    <svg width="20" height="22" viewBox="0 0 18 22" aria-hidden="true">
      <path
        fill="currentColor"
        d="M14.8 11.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.2-2.8.9-3.5.9s-1.8-.8-3-.8c-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.3 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7 2-.1 2.9-2.3c.7-1 1.2-2 1.5-3.1-3.9-1.5-3.8-5.5-3.8-5.6zM12.3 4.8c.6-.8 1.1-1.9.9-3-.9 0-2 .6-2.6 1.4-.6.7-1.1 1.8-.9 2.9 1 .1 2-.5 2.6-1.3z"
      />
    </svg>
  );
}

export default function GetAppPage() {
  return (
    <div className="page-fade">
      <section>
        <div className="site-wrap py-16 sm:py-24">
          <div className="mx-auto max-w-3xl">
          <p className="section-label">iPhone and Android</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Get Carnama
          </h1>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-text-secondary">
            The same app for owners and workshops. Android is on Google Play.
            iPhone is still in App Store review.
          </p>

          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            <article className="flex flex-col rounded-2xl border border-border-subtle bg-surface p-6">
              <p className="section-label">Android</p>
              <h2 className="mt-3 text-[22px] font-semibold tracking-tight">
                Google Play
              </h2>
              <p className="mt-2 flex-1 text-[15px] leading-relaxed text-text-secondary">
                Available now. Install Carnama and sign up as an owner or a
                workshop.
              </p>
              <TrackedAnchor
                href={PLAY_STORE_URL}
                className="btn-primary mt-8 w-full gap-2"
                target="_blank"
                rel="noopener noreferrer"
                event="store_click"
                params={{ store: 'google_play' }}
              >
                <PlayMark />
                Get it on Google Play
              </TrackedAnchor>
            </article>

            <article className="flex flex-col rounded-2xl border border-border-subtle bg-surface p-6">
              <p className="section-label">iPhone</p>
              <h2 className="mt-3 text-[22px] font-semibold tracking-tight">
                App Store
              </h2>
              <p className="mt-2 flex-1 text-[15px] leading-relaxed text-text-secondary">
                The public listing opens when Apple approves it. Until then,
                join the TestFlight beta with the link below.
              </p>
              {APP_STORE_URL ? (
                <TrackedAnchor
                  href={APP_STORE_URL}
                  className="btn-primary mt-8 w-full gap-2"
                  target="_blank"
                  rel="noopener noreferrer"
                  event="store_click"
                  params={{ store: 'app_store' }}
                >
                  <AppleMark />
                  Download on the App Store
                </TrackedAnchor>
              ) : (
                <div className="mt-8 space-y-3">
                  <button
                    type="button"
                    className="btn-ghost w-full gap-2"
                    disabled
                  >
                    <AppleMark />
                    App Store · in review
                  </button>
                  <TrackedAnchor
                    href={IPHONE_BETA_URL}
                    className="btn-primary w-full gap-2"
                    target="_blank"
                    rel="noopener noreferrer"
                    event="store_click"
                    params={{ store: 'testflight' }}
                  >
                    <AppleMark />
                    Join the iPhone beta
                  </TrackedAnchor>
                </div>
              )}
            </article>
          </div>

          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
