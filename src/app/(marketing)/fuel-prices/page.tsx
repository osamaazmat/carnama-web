import type { Metadata } from 'next';
import { breadcrumbJsonLd, Breadcrumbs } from '@/components/Breadcrumbs';
import Footer from '@/components/Footer';
import { FuelBoardView } from '@/components/fuel/FuelBoardView';
import { JsonLd } from '@/components/JsonLd';
import { formatDate } from '@/lib/dates';
import { pageMetadata, SITE_URL } from '@/lib/site';
import { getFuelPrices, type FuelBoard } from '@/lib/website';

export const revalidate = 60;

const FUEL_DESCRIPTION =
  'Official petrol, high octane, diesel, and CNG prices in Pakistan, plus the recent trend.';

export async function generateMetadata(): Promise<Metadata> {
  const result = await getFuelPrices(30);
  const asOf = result.ok ? formatDate(result.data.asOf) : null;
  return pageMetadata({
    title: 'Pakistan fuel prices',
    description: asOf
      ? `Official petrol, high octane, diesel, and CNG prices in Pakistan for ${asOf}, plus the recent trend.`
      : FUEL_DESCRIPTION,
    path: '/fuel-prices',
  });
}

export default async function FuelPricesPage() {
  const result = await getFuelPrices(30);

  return (
    <div className="page-fade">
      <section>
        <div className="site-wrap py-16 sm:py-24">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Pakistan fuel prices', href: '/fuel-prices' },
            ]}
          />
          <p className="section-label mt-6">Pakistan</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Pakistan fuel prices
          </h1>
          {result.ok ? (
            <FuelBoardView board={result.data} />
          ) : (
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-text-secondary">
              The official board is unavailable right now. Try again in a minute.
            </p>
          )}
        </div>
      </section>
      {result.ok ? <JsonLd data={fuelJsonLd(result.data)} /> : null}
      <Footer />
    </div>
  );
}

function fuelJsonLd(board: FuelBoard) {
  const offered = board.prices.filter((price) => price.available && price.unitPrice != null);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbJsonLd([
        { label: 'Home', href: '/' },
        { label: 'Pakistan fuel prices', href: '/fuel-prices' },
      ]),
      {
        '@type': 'Dataset',
        '@id': `${SITE_URL}/fuel-prices#board`,
        name: 'Pakistan official fuel prices',
        description: FUEL_DESCRIPTION,
        url: `${SITE_URL}/fuel-prices`,
        inLanguage: 'en',
        creator: { '@id': `${SITE_URL}/#organization` },
        spatialCoverage: { '@type': 'Country', name: 'Pakistan' },
        ...(board.asOf ? { temporalCoverage: board.asOf } : {}),
        ...(board.updatedAt ? { dateModified: board.updatedAt } : {}),
        ...(offered.length
          ? {
              variableMeasured: offered.map((price) => price.label),
            }
          : {}),
      },
    ],
  };
}
