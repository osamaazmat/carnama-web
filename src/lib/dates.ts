const TIME_ZONE = 'Asia/Karachi';

function parseDate(value: string): Date | null {
  const date = value.length === 10 ? new Date(`${value}T00:00:00+05:00`) : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatDate(value: string | null): string | null {
  if (!value) return null;
  const date = parseDate(value);
  if (!date) return null;
  return new Intl.DateTimeFormat('en-PK', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: TIME_ZONE,
  }).format(date);
}

export function formatDateTime(value: string | null): string | null {
  if (!value) return null;
  const date = parseDate(value);
  if (!date) return null;
  return new Intl.DateTimeFormat('en-PK', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    timeZone: TIME_ZONE,
  })
    .format(date)
    .replace(/ (am|pm)$/i, '\u00a0$1');
}

/** True when the page changed after it was dated. */
export function wasUpdated(publishedAt: string | null, updatedAt: string | null) {
  if (!publishedAt || !updatedAt) return Boolean(updatedAt && !publishedAt);
  const published = parseDate(publishedAt);
  const updated = parseDate(updatedAt);
  if (!published || !updated) return false;
  return updated.getTime() - published.getTime() > 60_000;
}

export function formatMoney(amount: number, currency: string) {
  const formatted = new Intl.NumberFormat('en-PK', {
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
  if (currency === 'PKR') return `Rs ${formatted}`;
  return `${currency} ${formatted}`;
}

export function volumeLabel(unit: string) {
  if (unit === 'KG') return 'kg';
  if (unit === 'L') return 'litre';
  return unit;
}
