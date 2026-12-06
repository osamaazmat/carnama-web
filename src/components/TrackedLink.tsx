'use client';

import Link from 'next/link';
import type { ComponentProps } from 'react';
import { logAnalyticsEvent } from '@/lib/analytics';

type EventProps = {
  event: string;
  params?: Record<string, string>;
};

export function TrackedLink({
  event,
  params,
  onClick,
  ...props
}: ComponentProps<typeof Link> & EventProps) {
  return (
    <Link
      {...props}
      onClick={(clickEvent) => {
        onClick?.(clickEvent);
        if (!clickEvent.defaultPrevented) void logAnalyticsEvent(event, params);
      }}
    />
  );
}

export function TrackedAnchor({
  event,
  params,
  onClick,
  ...props
}: ComponentProps<'a'> & EventProps) {
  return (
    <a
      {...props}
      onClick={(clickEvent) => {
        onClick?.(clickEvent);
        if (!clickEvent.defaultPrevented) void logAnalyticsEvent(event, params);
      }}
    />
  );
}
