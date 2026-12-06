import { TrackedAnchor, TrackedLink } from '@/components/TrackedLink';

export default function Footer() {
  return (
    <footer className="fade-rule">
      <div className="site-wrap flex flex-col gap-8 py-12 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="wordmark text-[16px] font-semibold text-text">Carnama</p>
          <p className="mt-2 max-w-sm text-[14px] leading-relaxed text-text-muted">
            Verified service history, fuel and spend, and a workshop map
            for cars and bikes in Pakistan.
          </p>
          <p className="mt-4 text-[14px] text-text-muted">
            Questions:{' '}
            <TrackedAnchor
              href="mailto:support@carnama.app"
              className="text-text-secondary underline-offset-2 hover:underline"
              event="generate_lead"
              params={{ location: 'footer' }}
            >
              support@carnama.app
            </TrackedAnchor>
          </p>
        </div>
        <nav
          aria-label="Footer"
          className="flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-text-muted"
        >
          <TrackedLink
            href="/get"
            className="hover:text-text"
            event="cta_click"
            params={{ location: 'footer' }}
          >
            Get the app
          </TrackedLink>
          <TrackedLink
            href="/posts"
            className="hover:text-text"
            event="nav_click"
            params={{ location: 'footer', label: 'Posts', destination: '/posts' }}
          >
            Posts
          </TrackedLink>
          <TrackedLink
            href="/fuel-prices"
            className="hover:text-text"
            event="nav_click"
            params={{ location: 'footer', label: 'Fuel prices', destination: '/fuel-prices' }}
          >
            Fuel prices
          </TrackedLink>
          <TrackedLink
            href="/privacy"
            className="hover:text-text"
            event="nav_click"
            params={{ location: 'footer', label: 'Privacy', destination: '/privacy' }}
          >
            Privacy
          </TrackedLink>
          <TrackedLink
            href="/terms"
            className="hover:text-text"
            event="nav_click"
            params={{ location: 'footer', label: 'Terms', destination: '/terms' }}
          >
            Terms
          </TrackedLink>
          <TrackedLink
            href="/privacy#delete-account"
            className="hover:text-text"
            event="nav_click"
            params={{
              location: 'footer',
              label: 'Delete account',
              destination: '/privacy#delete-account',
            }}
          >
            Delete account
          </TrackedLink>
        </nav>
      </div>
      <div className="site-wrap border-t border-border-subtle py-6 text-[13px] text-text-muted">
        © 2026 Carnama
      </div>
    </footer>
  );
}
