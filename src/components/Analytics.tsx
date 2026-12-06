'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { contentGroup, initAnalytics, logAnalyticsEvent } from '@/lib/analytics';

const HOME_SECTIONS = ['owners', 'costs', 'workshops', 'how', 'posts'];

export function Analytics() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const search = searchParams.toString();
  const landingView = useRef(true);

  useEffect(() => {
    if (skipPath(pathname)) return;
    const pagePath = search ? `${pathname}?${search}` : pathname;
    void initAnalytics();
    const timeout = window.setTimeout(() => {
      // The Google tag records the first full page load. This adds the group
      // without sending a second page view.
      if (landingView.current) {
        landingView.current = false;
        void logAnalyticsEvent('page_context', {
          page_path: pagePath,
          content_group: contentGroup(pathname),
        });
        return;
      }
      void logAnalyticsEvent('page_view', {
        page_path: pagePath,
        page_title: document.title,
        page_location: `${window.location.origin}${pagePath}`,
        content_group: contentGroup(pathname),
      });
    }, 0);
    return () => window.clearTimeout(timeout);
  }, [pathname, search]);

  return null;
}

export function SectionViews() {
  useEffect(() => {
    const seen = new Set<string>();
    const nodes = HOME_SECTIONS.map((id) => document.getElementById(id)).filter(
      (node): node is HTMLElement => node != null
    );
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || seen.has(entry.target.id)) continue;
          seen.add(entry.target.id);
          observer.unobserve(entry.target);
          void logAnalyticsEvent('section_view', { section: entry.target.id });
        }
      },
      { threshold: 0 }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return null;
}

export function NotFoundView() {
  const pathname = usePathname();

  useEffect(() => {
    void logAnalyticsEvent('view_not_found', { page_path: pathname });
  }, [pathname]);

  return null;
}

function skipPath(pathname: string) {
  if (pathname.startsWith('/app/')) return true;
  return /^\/posts\/[^/]+\/preview\/?$/.test(pathname);
}
