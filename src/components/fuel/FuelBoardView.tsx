import { formatDate, formatDateTime, formatMoney, volumeLabel } from '@/lib/dates';
import type { FuelBoard, FuelHistoryPoint, FuelPrice } from '@/lib/website';

const series = [
  { key: 'petrol', label: 'Petrol', color: 'var(--text)' },
  { key: 'highOctane', label: 'High octane', color: 'var(--accent)' },
  { key: 'diesel', label: 'Diesel', color: 'var(--text-muted)' },
  { key: 'cng', label: 'CNG', color: 'var(--warning)' },
] as const;

type SeriesKey = (typeof series)[number]['key'];

function segments(points: FuelHistoryPoint[], key: SeriesKey) {
  const runs: { index: number; value: number }[][] = [];
  let current: { index: number; value: number }[] = [];
  points.forEach((point, index) => {
    const value = point[key];
    if (value == null) {
      if (current.length) runs.push(current);
      current = [];
      return;
    }
    current.push({ index, value });
  });
  if (current.length) runs.push(current);
  return runs;
}

function FuelChart({
  history,
  currency,
}: {
  history: FuelHistoryPoint[];
  currency: string;
}) {
  const active = series.filter((item) =>
    history.some((point) => point[item.key] != null)
  );
  const numbers = history.flatMap((point) =>
    active
      .map((item) => point[item.key])
      .filter((value): value is number => value != null)
  );
  if (active.length === 0 || numbers.length < 2 || history.length < 2) return null;

  const width = 720;
  const height = 240;
  const pad = { top: 16, right: 12, bottom: 32, left: 52 };
  const min = Math.min(...numbers);
  const max = Math.max(...numbers);
  const span = max - min || 1;
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;
  const xAt = (index: number) =>
    pad.left + (history.length === 1 ? innerW / 2 : (index / (history.length - 1)) * innerW);
  const yAt = (value: number) => pad.top + ((max - value) / span) * innerH;

  const labelCount = Math.min(5, history.length);
  const labelIndexes = Array.from({ length: labelCount }, (_, i) =>
    Math.round((i * (history.length - 1)) / Math.max(labelCount - 1, 1))
  );

  return (
    <figure className="mt-12">
      <figcaption className="text-[15px] font-semibold">Recent prices</figcaption>
      <p className="mt-1 text-[14px] text-text-muted">Oldest day on the left.</p>
      <div className="mt-4 overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label="Fuel price trend, oldest day first"
          className="h-auto min-w-[560px] w-full"
        >
          {[0, 0.5, 1].map((step) => {
            const value = min + span * (1 - step);
            const y = yAt(value);
            return (
              <g key={step}>
                <line
                  x1={pad.left}
                  x2={width - pad.right}
                  y1={y}
                  y2={y}
                  stroke="var(--border-subtle)"
                />
                <text
                  x={pad.left - 8}
                  y={y + 4}
                  textAnchor="end"
                  fill="var(--text-muted)"
                  fontSize="11"
                >
                  {formatMoney(value, currency).replace('Rs ', '')}
                </text>
              </g>
            );
          })}
          {active.map((item) =>
            segments(history, item.key).map((run, runIndex) => (
              <g key={`${item.key}-${runIndex}`}>
                {run.length > 1 ? (
                  <polyline
                    fill="none"
                    stroke={item.color}
                    strokeWidth="2"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    points={run
                      .map((point) => `${xAt(point.index)},${yAt(point.value)}`)
                      .join(' ')}
                  />
                ) : null}
                {run.map((point) => (
                  <circle
                    key={`${item.key}-${point.index}`}
                    cx={xAt(point.index)}
                    cy={yAt(point.value)}
                    r="3"
                    fill={item.color}
                  />
                ))}
              </g>
            ))
          )}
          {labelIndexes.map((index) => (
            <text
              key={history[index].dateKey}
              x={xAt(index)}
              y={height - 8}
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="11"
            >
              {formatDate(history[index].dateKey)?.replace(/,?\s\d{4}$/, '')}
            </text>
          ))}
        </svg>
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-text-secondary">
        {active.map((item) => (
          <li key={item.key} className="flex items-center gap-2">
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ background: item.color }}
              aria-hidden="true"
            />
            {item.label}
          </li>
        ))}
      </ul>
    </figure>
  );
}

function PriceCard({ price, asOf }: { price: FuelPrice; asOf: string | null }) {
  const dated =
    price.available && price.dateKey && asOf && price.dateKey !== asOf
      ? formatDate(price.dateKey)
      : null;
  return (
    <article className="flex flex-col rounded-2xl border border-border-subtle bg-surface p-6">
      <h2 className="text-[15px] font-semibold text-text-secondary">{price.label}</h2>
      {price.available && price.unitPrice != null ? (
        <>
          <p className="mt-3 text-3xl font-semibold tracking-tight">
            {formatMoney(price.unitPrice, price.currency)}
          </p>
          <p className="mt-1 text-[14px] text-text-muted">
            per {volumeLabel(price.volumeUnit)}
            {price.city ? ` · ${price.city}` : ''}
          </p>
          {dated ? (
            <p className="mt-2 text-[13px] text-text-muted">Price from {dated}</p>
          ) : null}
          {price.note ? (
            <p className="mt-3 text-[14px] leading-relaxed text-text-secondary">{price.note}</p>
          ) : null}
          {price.priceNotice ? (
            <p className="mt-3 text-[13px] leading-relaxed text-text-muted">{price.priceNotice}</p>
          ) : null}
        </>
      ) : (
        <p className="mt-3 text-[15px] leading-relaxed text-text-secondary">
          {price.priceNotice ?? 'No official price for this grade.'}
        </p>
      )}
    </article>
  );
}

function HistoryTable({
  history,
  currency,
}: {
  history: FuelHistoryPoint[];
  currency: string;
}) {
  if (history.length === 0) return null;
  const cell = (value: number | null) =>
    value == null ? '—' : formatMoney(value, currency);
  return (
    <details className="mt-10">
      <summary className="cursor-pointer text-[15px] font-semibold">
        Daily prices
      </summary>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-[14px]">
          <thead className="text-text-muted">
            <tr>
              <th className="py-2 pr-4 font-medium">Date</th>
              <th className="py-2 pr-4 font-medium">Petrol</th>
              <th className="py-2 pr-4 font-medium">High octane</th>
              <th className="py-2 pr-4 font-medium">Diesel</th>
              <th className="py-2 font-medium">CNG</th>
            </tr>
          </thead>
          <tbody>
            {[...history].reverse().map((row) => (
              <tr key={row.dateKey} className="border-t border-border-subtle">
                <th className="py-2 pr-4 font-medium" scope="row">
                  {formatDate(row.dateKey)}
                </th>
                <td className="py-2 pr-4">{cell(row.petrol)}</td>
                <td className="py-2 pr-4">{cell(row.highOctane)}</td>
                <td className="py-2 pr-4">{cell(row.diesel)}</td>
                <td className="py-2">{cell(row.cng)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

export function FuelBoardView({ board }: { board: FuelBoard }) {
  const asOf = formatDate(board.asOf);
  const updated = formatDateTime(board.updatedAt);
  return (
    <div>
      <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-text-secondary">
        {asOf ? (
          <>
            Board date <time dateTime={board.asOf ?? undefined}>{asOf}</time>.
          </>
        ) : (
          'No official board date yet.'
        )}
        {updated ? (
          <>
            {' '}
            Last change <time dateTime={board.updatedAt ?? undefined}>{updated}</time>.
          </>
        ) : null}
      </p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {board.prices.map((price) => (
          <PriceCard key={price.fuelGrade} price={price} asOf={board.asOf} />
        ))}
      </div>
      <FuelChart history={board.history} currency={board.currency} />
      <HistoryTable history={board.history} currency={board.currency} />
    </div>
  );
}
