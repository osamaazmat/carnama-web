import 'server-only';

const REVALIDATE_SECONDS = 60;
const MAX_POST_PAGES = 20;

export type FeatureImage = {
  url: string;
  alt: string;
  width: number | null;
  height: number | null;
};

export type PostSummary = {
  title: string;
  slug: string;
  shortDescription: string;
  featureImage: FeatureImage | null;
  authorName: string | null;
  featured: boolean;
  publishedAt: string | null;
  updatedAt: string | null;
};

export type Post = PostSummary & {
  body: string;
};

export type PostResponse = {
  post: Post;
  canonicalSlug: string;
  redirected: boolean;
};

export type PreviewResponse = PostResponse & {
  preview: true;
  status: string;
};

export type FuelPrice = {
  fuelGrade: string;
  label: string;
  unitPrice: number | null;
  currency: string;
  volumeUnit: string;
  dateKey: string | null;
  city: string | null;
  note: string | null;
  available: boolean;
  priceNotice: string | null;
};

export type FuelHistoryPoint = {
  dateKey: string;
  petrol: number | null;
  highOctane: number | null;
  diesel: number | null;
  cng: number | null;
};

export type FuelBoard = {
  country: string;
  currency: string;
  asOf: string | null;
  updatedAt: string | null;
  prices: FuelPrice[];
  history: FuelHistoryPoint[];
};

export type WebsiteFailure = {
  ok: false;
  status: number;
  code: string | null;
};

export type WebsiteResult<T> = { ok: true; data: T } | WebsiteFailure;

type ListResponse = {
  posts: PostSummary[];
  nextCursor: string | null;
  hasMore: boolean;
};

function apiBase(): string | null {
  const raw = process.env.API_URL?.trim();
  if (!raw) return null;
  return raw.replace(/\/$/, '');
}

function websiteKey(): string | null {
  const key = process.env.WEBSITE_API_KEY?.trim();
  if (!key || key.length < 16) return null;
  return key;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function asString(value: unknown): string | null {
  return typeof value === 'string' ? value : null;
}

function asBoolean(value: unknown): boolean {
  return value === true;
}

function asNumber(value: unknown): number | null {
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

function parseImage(value: unknown): FeatureImage | null {
  if (!isRecord(value)) return null;
  const url = asString(value.url);
  if (!url || !url.startsWith('https://')) return null;
  return {
    url,
    alt: asString(value.alt) ?? '',
    width: asNumber(value.width),
    height: asNumber(value.height),
  };
}

function parseSummary(value: unknown): PostSummary | null {
  if (!isRecord(value)) return null;
  const title = asString(value.title);
  const slug = asString(value.slug);
  if (!title || !slug) return null;
  return {
    title,
    slug,
    shortDescription: asString(value.shortDescription) ?? '',
    featureImage: parseImage(value.featureImage),
    authorName: asString(value.authorName),
    featured: asBoolean(value.featured),
    publishedAt: asString(value.publishedAt),
    updatedAt: asString(value.updatedAt),
  };
}

function parsePost(value: unknown): Post | null {
  const summary = parseSummary(value);
  if (!summary || !isRecord(value) || typeof value.body !== 'string') return null;
  return { ...summary, body: value.body };
}

function parseList(value: unknown): ListResponse | null {
  if (!isRecord(value) || !Array.isArray(value.posts)) return null;
  const posts: PostSummary[] = [];
  for (const row of value.posts) {
    const post = parseSummary(row);
    if (!post) return null;
    posts.push(post);
  }
  return {
    posts,
    nextCursor: asString(value.nextCursor),
    hasMore: value.hasMore === true,
  };
}

function parsePostResponse(value: unknown): PostResponse | null {
  if (!isRecord(value)) return null;
  const post = parsePost(value.post);
  const canonicalSlug = asString(value.canonicalSlug);
  if (!post || !canonicalSlug) return null;
  return {
    post,
    canonicalSlug,
    redirected: value.redirected === true,
  };
}

function parsePreview(value: unknown): PreviewResponse | null {
  const base = parsePostResponse(value);
  if (!base || !isRecord(value) || value.preview !== true) return null;
  return {
    ...base,
    preview: true,
    status: asString(value.status) ?? 'draft',
  };
}

function parseFuel(value: unknown): FuelBoard | null {
  if (!isRecord(value) || !Array.isArray(value.prices) || !Array.isArray(value.history)) {
    return null;
  }
  const prices: FuelPrice[] = [];
  for (const row of value.prices) {
    if (!isRecord(row)) return null;
    const label = asString(row.label);
    const fuelGrade = asString(row.fuelGrade);
    if (!label || !fuelGrade) return null;
    prices.push({
      fuelGrade,
      label,
      unitPrice: asNumber(row.unitPrice),
      currency: asString(row.currency) ?? asString(value.currency) ?? 'PKR',
      volumeUnit: asString(row.volumeUnit) ?? 'L',
      dateKey: asString(row.dateKey),
      city: asString(row.city),
      note: asString(row.note),
      available: row.available === true,
      priceNotice: asString(row.priceNotice),
    });
  }
  const history: FuelHistoryPoint[] = [];
  for (const row of value.history) {
    if (!isRecord(row)) return null;
    const dateKey = asString(row.dateKey);
    if (!dateKey) return null;
    history.push({
      dateKey,
      petrol: asNumber(row.petrol),
      highOctane: asNumber(row.highOctane),
      diesel: asNumber(row.diesel),
      cng: asNumber(row.cng),
    });
  }
  return {
    country: asString(value.country) ?? 'PK',
    currency: asString(value.currency) ?? 'PKR',
    asOf: asString(value.asOf),
    updatedAt: asString(value.updatedAt),
    prices,
    history,
  };
}

async function websiteFetch<T>(
  path: string,
  parse: (value: unknown) => T | null,
  cache: 'default' | 'no-store'
): Promise<WebsiteResult<T>> {
  const base = apiBase();
  const key = websiteKey();
  if (!base || !key) {
    return { ok: false, status: 503, code: 'WEBSITE_API_UNAVAILABLE' };
  }

  let response: Response;
  try {
    response = await fetch(`${base}${path}`, {
      headers: {
        Accept: 'application/json',
        'X-Website-Key': key,
      },
      ...(cache === 'no-store'
        ? { cache: 'no-store' as const }
        : { next: { revalidate: REVALIDATE_SECONDS } }),
    });
  } catch {
    return { ok: false, status: 503, code: 'WEBSITE_API_UNAVAILABLE' };
  }

  if (!response.ok) {
    let code: string | null = null;
    try {
      const body = (await response.json()) as unknown;
      if (isRecord(body)) code = asString(body.code);
    } catch {
      code = null;
    }
    return { ok: false, status: response.status, code };
  }

  try {
    const data = parse(await response.json());
    if (!data) return { ok: false, status: 502, code: null };
    return { ok: true, data };
  } catch {
    return { ok: false, status: 502, code: null };
  }
}

export function splitFeatured(posts: PostSummary[]) {
  const featured = posts.find((post) => post.featured) ?? null;
  const rest = featured ? posts.filter((post) => post.slug !== featured.slug) : posts;
  return { featured, rest };
}

/** First page only. The homepage does not walk the whole index. */
export function listPosts(limit = 50) {
  const size = Math.min(100, Math.max(1, limit));
  return websiteFetch(
    `/api/website/posts?limit=${size}`,
    parseList,
    'default'
  );
}

/** Homepage and the post index. Follows nextCursor while hasMore is true. */
export async function listAllPosts(): Promise<WebsiteResult<PostSummary[]>> {
  const posts: PostSummary[] = [];
  const seen = new Set<string>();
  let cursor: string | null = null;

  for (let page = 0; page < MAX_POST_PAGES; page += 1) {
    const query = new URLSearchParams({ limit: '50' });
    if (cursor) query.set('cursor', cursor);
    const result = await websiteFetch(
      `/api/website/posts?${query.toString()}`,
      parseList,
      'default'
    );
    if (!result.ok) return result;
    posts.push(...result.data.posts);
    if (!result.data.hasMore || !result.data.nextCursor) break;
    if (seen.has(result.data.nextCursor)) break;
    seen.add(result.data.nextCursor);
    cursor = result.data.nextCursor;
  }

  return { ok: true, data: posts };
}

export function getPost(slug: string) {
  return websiteFetch(
    `/api/website/posts/${encodeURIComponent(slug)}`,
    parsePostResponse,
    'default'
  );
}

export function previewPost(slug: string) {
  return websiteFetch(
    `/api/website/posts/${encodeURIComponent(slug)}/preview`,
    parsePreview,
    'no-store'
  );
}

export function getFuelPrices(days = 30) {
  const span = Math.min(90, Math.max(7, days));
  return websiteFetch(
    `/api/website/fuel-prices?days=${span}`,
    parseFuel,
    'default'
  );
}
