import type { Metadata } from 'next';
import { Suspense } from 'react';
import { aeratorSets } from '@/data/products';
import { getLiveProductsAction } from '@/lib/products-server';
import AeratorCatalogView from '@/components/products/AeratorCatalogView';
import JsonLd from '@/components/seo/JsonLd';
import { categoryJsonLd } from '@/lib/schema';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Aerators by Brand & Paddle Category | SEA BOSS & AQUA LION',
  description:
    'Browse SEA BOSS and AQUA LION aquaculture aerators by paddle category (2 Paddle, 4 Paddle, 6 Paddle, 8 Paddle) in Three Phase and Single Phase models.',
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
