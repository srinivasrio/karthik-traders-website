import type { Metadata } from 'next';
import { Suspense } from 'react';
import { aeratorSets } from '@/data/products';
import { getLiveProductsAction } from '@/lib/products-server';
import AeratorCatalogView from '@/components/products/AeratorCatalogView';
import JsonLd from '@/components/seo/JsonLd';
import { categoryJsonLd } from '@/lib/schema';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Aerators by Brand & HP Category | SEA BOSS & AQUA LION',
  description:
    'Browse SEA BOSS and AQUA LION aquaculture aerators by motor HP category (2HP, 4HP, 6HP, 8HP, 10HP) in Three Phase and Single Phase models.',
  alternates: { canonical: '/aerators' },
};

export default async function AeratorsPage() {
  const products = await getLiveProductsAction(aeratorSets);

  return (
    <>
      <h1 className="sr-only">Aquaculture Aerators — SEA BOSS &amp; AQUA LION</h1>
      <JsonLd data={categoryJsonLd(products, { categoryTitle: 'Aerators', categoryHref: '/aerator-sets' })} />
      <Suspense fallback={<div className="min-h-screen bg-[#FBFBFB]" />}>
        <AeratorCatalogView
          initialProducts={products}
          syncQueryParams={true}
          backContext="/aerators"
        />
      </Suspense>
    </>
  );
}
