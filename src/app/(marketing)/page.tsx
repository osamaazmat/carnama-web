import type { Metadata } from 'next';
import { SectionViews } from '@/components/Analytics';
import Footer from '@/components/Footer';
import { TrackedAnchor, TrackedLink } from '@/components/TrackedLink';
import { FeaturedPost, PostCard } from '@/components/posts/PostCards';
import {
  HeroCluster,
  MapSketch,
} from '@/components/UiSketches';
import { pageMetadata } from '@/lib/site';
import { listPosts, splitFeatured } from '@/lib/website';

export const metadata: Metadata = pageMetadata({ path: '/' });
export const revalidate = 60;

const ownerBlocks = [
  {
    title: 'Garage',
    body: 'Add cars and bikes from a catalog. One list, with a type badge. Photos, plate, and chassis stay on the vehicle.',
  },
  {
    title: 'Records',
    body: 'Oil, brakes, tyres, and the rest — with mileage, cost, and notes. Self-logged, pending, or verified when the shop confirms.',
  },
  {
    title: 'Transfer',
    body: 'Send an offer to another Carnama email. Keep the plate or send it with the vehicle. They accept in the app. You can cancel for 7 days. History stays on the vehicle.',
  },
  {
    title: 'Retained plates',
    body: 'If you keep a plate after a transfer, reuse it on a new vehicle or release it.',
  },
];

const costBlocks = [
  {
    title: 'Fuel',
    body: 'Log petrol, high octane, diesel, or CNG with volume, total, and odometer. Petrol, diesel, and high octane use the official daily board. High octane can still differ by city and station.',
  },
  {
    title: 'This month',
    body: 'Home shows month-to-date service and fuel spend. Open it for a week, month, year, or a range you choose.',
  },
  {
    title: 'Monthly report',
    body: 'When the month closes, Carnama sends a report you can export as a PDF.',
  },
  {
    title: 'One feed',
    body: 'Service and fuel sit in the same records list, so a vehicle’s file and its spend stay together.',
  },
];

const workshopBlocks = [
  {
    title: 'On the map',
    body: 'Owners see verified workshops near them. Search by name or service, check hours, call, or get directions.',
  },
  {
    title: 'Book a visit',
    body: 'Pick an open hour in the next week. The shop accepts, declines, or suggests another time. Hours and the map pin come from the shop profile.',
  },
  {
    title: 'Look up a plate',
    body: 'Search by plate and log the visit. Attach up to five receipt photos. Find an invoice later by number.',
  },
  {
    title: 'Verify',
    body: 'When an owner tags your shop, accept to verify or dismiss to leave it as self-logged. New plates get a catalog entry.',
  },
];

const steps = [
  {
    n: '01',
    title: 'Owner adds a vehicle',
    body: 'Car or bike from the catalog, with plate, mileage, and chassis.',
  },
  {
    n: '02',
    title: 'Work is logged or verified',
    body: 'Owners log service. Workshops look up the plate, log their own work, and confirm jobs tagged to them.',
  },
  {
    n: '03',
    title: 'Spend adds up',
    body: 'Fuel and service roll into the month. A report is ready when the month closes.',
  },
  {
    n: '04',
    title: 'History follows the vehicle',
    body: 'Service history stays with the vehicle when you transfer ownership.',
  },
];

function FeatureGrid({
  items,
}: {
  items: { title: string; body: string }[];
}) {
  return (
    <div className="mt-10 grid gap-4 sm:grid-cols-2">
      {items.map((block) => (
        <div key={block.title} className="rounded-2xl border border-border-subtle bg-surface p-6">
          <h3 className="text-[17px] font-semibold">{block.title}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-text-secondary">
            {block.body}
          </p>
        </div>
      ))}
    </div>
  );
}

export default async function Home() {
  const postsResult = await listPosts(4);
  const posts = postsResult.ok ? splitFeatured(postsResult.data.posts) : null;
  return (
    <div className="page-fade">
      <SectionViews />
      <section className="hero">
        <div className="site-wrap grid items-center gap-10 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-28">
          <div>
            <p className="section-label">Pakistan · cars and bikes</p>
            <h1 className="mt-4 max-w-xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[56px] lg:leading-[1.08]">
              Keep the history with the vehicle.
            </h1>
            <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-text-secondary">
              Carnama is the digital vehicle passport for owners and workshops.
              Log work, verify it at a shop, track fuel and what you spend, and
              pass the vehicle on without losing the file.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <TrackedLink
                href="/get"
                className="btn-primary"
                event="cta_click"
                params={{ location: 'hero' }}
              >
                Get the app
              </TrackedLink>
              <TrackedAnchor
                href="#workshops"
                className="btn-ghost"
                event="nav_click"
                params={{ location: 'hero', label: 'For workshops', destination: '#workshops' }}
              >
                For workshops
              </TrackedAnchor>
            </div>
            <p className="mt-4 text-[14px] text-text-muted">
              Available on iOS and Android
            </p>
          </div>
          <div className="lg:justify-self-end">
            <HeroCluster />
          </div>
        </div>
      </section>

      <section
        id="owners"
        className="band scroll-mt-16"
      >
        <div className="site-wrap py-20 lg:py-24">
          <div className="max-w-2xl">
            <p className="section-label">Owners</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">
              Cars and bikes in one garage
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed text-text-secondary">
              Keep a garage, log service, and let workshops verify work. When
              you sell, history stays with the vehicle.
            </p>
          </div>
          <FeatureGrid items={ownerBlocks} />
        </div>
      </section>

      <section id="costs" className="fade-rule scroll-mt-16">
        <div className="site-wrap py-20 lg:py-24">
          <div className="max-w-2xl">
            <p className="section-label">Fuel and costs</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">
              What the vehicle costs, in the same file
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed text-text-secondary">
              Refills use the official daily board. Service and fuel add up on
              Home, and the closed month becomes a report you can export.
            </p>
            <p className="mt-4">
              <TrackedLink
                href="/fuel-prices"
                className="text-[15px] font-semibold underline underline-offset-4"
                event="nav_click"
                params={{ location: 'home', label: 'Official fuel prices', destination: '/fuel-prices' }}
              >
                Official fuel prices
              </TrackedLink>
            </p>
          </div>
          <FeatureGrid items={costBlocks} />
        </div>
      </section>

      <section
        id="workshops"
        className="band scroll-mt-16"
      >
        <div className="site-wrap grid items-start gap-12 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:py-24">
          <div className="lg:sticky lg:top-24">
            <p className="section-label">Workshops</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">
              Find the shop, then log the visit
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed text-text-secondary">
              Owners find a workshop on the map and request a visit. The shop
              looks up the plate, logs the work, and confirms jobs tagged to
              them.
            </p>
            <div className="mt-10 hidden lg:block">
              <MapSketch />
            </div>
          </div>
          <div>
            <div className="mb-10 lg:hidden">
              <MapSketch />
            </div>
            <FeatureGrid items={workshopBlocks} />
          </div>
        </div>
      </section>

      <section
        id="how"
        className="fade-rule scroll-mt-16"
      >
        <div className="site-wrap py-20 lg:py-24">
          <div className="max-w-2xl">
            <p className="section-label">How it fits together</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">
              Four steps
            </h2>
          </div>
          <ol className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <li key={step.n}>
                <p className="text-[13px] font-semibold tracking-wide text-accent">
                  {step.n}
                </p>
                <h3 className="mt-3 text-[18px] font-semibold">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-text-secondary">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {posts && (posts.featured || posts.rest.length > 0) ? (
        <section id="posts" className="fade-rule scroll-mt-16">
          <div className="site-wrap py-20 lg:py-24">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="section-label">Posts</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight">
                  From Carnama
                </h2>
              </div>
              <TrackedLink
                href="/posts"
                className="text-[15px] font-semibold underline underline-offset-4"
                event="nav_click"
                params={{ location: 'home', label: 'All posts', destination: '/posts' }}
              >
                All posts
              </TrackedLink>
            </div>
            <div className="mt-10 space-y-4">
              {posts.featured ? (
                <FeaturedPost post={posts.featured} placement="home_featured" />
              ) : null}
              {posts.rest.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {posts.rest.map((post) => (
                    <PostCard key={post.slug} post={post} placement="home_list" />
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      <section className="band">
        <div className="site-wrap flex flex-col items-start justify-between gap-8 py-16 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">
              Get Carnama
            </h2>
            <p className="mt-2 max-w-md text-[15px] text-text-secondary">
              Available on iOS and Android. For owners and workshops.
            </p>
          </div>
          <TrackedLink
            href="/get"
            className="btn-primary"
            event="cta_click"
            params={{ location: 'home_closing' }}
          >
            Get the app
          </TrackedLink>
        </div>
      </section>

      <Footer />
    </div>
  );
}
