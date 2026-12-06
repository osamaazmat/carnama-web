type AnalyticsParams = Record<string, string>;
type AnalyticsInstance = import('firebase/analytics').Analytics;

let analyticsPromise: Promise<AnalyticsInstance | null> | null = null;

function firebaseConfig() {
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  const authDomain = process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN;
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const appId = process.env.NEXT_PUBLIC_FIREBASE_APP_ID;
  const measurementId = process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID;
  if (!apiKey || !authDomain || !projectId || !appId || !measurementId) return null;

  return {
    apiKey,
    authDomain,
    projectId,
    appId,
    measurementId,
    ...(process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
      ? { storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET }
      : {}),
    ...(process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
      ? { messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID }
      : {}),
  };
}

type Gtag = (...args: unknown[]) => void;
type AnalyticsWindow = Window & { dataLayer?: unknown[]; gtag?: Gtag };

export function contentGroup(pathname: string) {
  if (pathname === '/') return 'home';
  if (pathname === '/get') return 'get';
  if (pathname === '/posts') return 'posts';
  if (pathname.startsWith('/posts/')) return 'post';
  if (pathname === '/fuel-prices') return 'fuel';
  if (pathname === '/privacy') return 'privacy';
  if (pathname === '/terms') return 'terms';
  return 'other';
}

function queueMeasurementConfig(measurementId: string) {
  const browserWindow = window as AnalyticsWindow;
  browserWindow.dataLayer = browserWindow.dataLayer ?? [];
  if (typeof browserWindow.gtag !== 'function') {
    browserWindow.gtag = function gtag() {
      // gtag.js reads an arguments object, not a plain array.
      browserWindow.dataLayer?.push(arguments);
    };
  }
  const pagePath = `${window.location.pathname}${window.location.search}`;
  browserWindow.gtag('config', measurementId, {
    send_page_view: false,
    content_group: contentGroup(window.location.pathname),
    page_path: pagePath,
    page_location: window.location.href,
    ...(process.env.NODE_ENV === 'development' ? { debug_mode: true } : {}),
  });
}

async function loadAnalytics(): Promise<AnalyticsInstance | null> {
  const config = firebaseConfig();
  if (!config || typeof window === 'undefined') return null;
  queueMeasurementConfig(config.measurementId);

  const { getApps, initializeApp } = await import('firebase/app');
  const { initializeAnalytics, isSupported } = await import('firebase/analytics');
  if (!(await isSupported())) return null;

  const app = getApps()[0] ?? initializeApp(config);
  return initializeAnalytics(app, {
    config: {
      send_page_view: false,
      content_group: contentGroup(window.location.pathname),
      ...(process.env.NODE_ENV === 'development' ? { debug_mode: true } : {}),
    },
  });
}

function analyticsInstance() {
  if (typeof window === 'undefined' || !firebaseConfig()) return Promise.resolve(null);
  if (!analyticsPromise) analyticsPromise = loadAnalytics();
  return analyticsPromise;
}

export function initAnalytics() {
  return analyticsInstance();
}

export async function logAnalyticsEvent(name: string, params?: AnalyticsParams) {
  const analytics = await analyticsInstance();
  if (!analytics) return;
  const { logEvent } = await import('firebase/analytics');
  logEvent(analytics, name, params);
}
