'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { logAnalyticsEvent } from '@/lib/analytics';

const links = [
  { href: '/#owners', label: 'Owners' },
  { href: '/#costs', label: 'Costs' },
  { href: '/#workshops', label: 'Workshops' },
  { href: '/posts', label: 'Posts' },
  { href: '/fuel-prices', label: 'Fuel' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const startY = window.scrollY;
    let touchX = 0;
    let touchY = 0;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const onResize = () => {
      if (window.matchMedia('(min-width: 768px)').matches) setOpen(false);
    };
    const onScroll = () => {
      if (Math.abs(window.scrollY - startY) > 2) setOpen(false);
    };
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) > 4 || Math.abs(event.deltaX) > 4) setOpen(false);
    };
    const onTouchStart = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!touch) return;
      touchX = touch.clientX;
      touchY = touch.clientY;
    };
    const onTouchMove = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!touch) return;
      const moved = Math.hypot(touch.clientX - touchX, touch.clientY - touchY);
      if (moved > 10) setOpen(false);
    };

    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, true);
    document.addEventListener('scroll', onScroll, true);
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll, true);
      document.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, [open]);

  function close() {
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border-subtle bg-background/95 backdrop-blur-md">
      <div className="site-wrap flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="flex shrink-0 items-center"
          aria-label="Carnama home"
          onClick={() => {
            close();
            void logAnalyticsEvent('nav_click', {
              location: 'header',
              label: 'Home',
              destination: '/',
            });
          }}
        >
          <img
            src="/images/carnama-logo.svg"
            alt="Carnama"
            width={156}
            height={45}
            className="logo-mark logo-light h-8 w-[110px] sm:h-9 sm:w-[124px]"
          />
          <img
            src="/images/carnama-logo-dark.svg"
            alt=""
            width={156}
            height={45}
            className="logo-mark logo-dark h-8 w-[110px] sm:h-9 sm:w-[124px]"
          />
        </Link>
        <nav className="hidden items-center gap-7 text-[15px] text-text-secondary md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-text"
              onClick={() =>
                void logAnalyticsEvent('nav_click', {
                  location: 'header',
                  label: link.label,
                  destination: link.href,
                })
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-text md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>
      {open
        ? createPortal(
            <button
              type="button"
              className="fixed inset-0 z-40 bg-black/40 md:hidden"
              aria-label="Close menu"
              onClick={close}
            />,
            document.body
          )
        : null}
      {open ? (
        <nav
          id="mobile-nav"
          className="absolute inset-x-0 top-full z-50 border-b border-border-subtle bg-background md:hidden"
        >
          <div className="site-wrap flex flex-col pb-5 pt-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => {
                  close();
                  void logAnalyticsEvent('nav_click', {
                    location: 'header_mobile',
                    label: link.label,
                    destination: link.href,
                  });
                }}
                className="border-b border-border-subtle py-4 text-[17px] font-medium text-text"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/get"
              onClick={() => {
                close();
                void logAnalyticsEvent('cta_click', { location: 'header_mobile' });
              }}
              className="btn-primary mt-4 w-full"
            >
              Get the app
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}

function MenuIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M2.5 4.5h13M2.5 9h13M2.5 13.5h13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M4.5 4.5l9 9M13.5 4.5l-9 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
