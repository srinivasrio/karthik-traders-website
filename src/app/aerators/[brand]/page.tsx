import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { aeratorSets } from '@/data/products';
import { getLiveProductsAction } from '@/lib/products-server';
import {
  AERATOR_BRAND_META,
  normalizeBrandToSlug,
  normalizeHpSlug,
  resolveHpCategory,
} from '@/lib/aerator-catalog';
import AeratorCatalogView from '@/components/products/AeratorCatalogView';
import JsonLd from '@/components/seo/JsonLd';
import { categoryJsonLd } from '@/lib/schema';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ brand: string }>;
}): Promise<Metadata> {
  const { brand } = await params;
  const brandSlug = normalizeBrandToSlug(brand);
  if (!brandSlug) return { title: 'Brand Not Found' };
  const meta = AERATOR_BRAND_META[brandSlug];
  return {
    title: `${meta.displayName} — 2HP to ${brandSlug === 'aqualion' ? '10HP' : '8HP'} Models`,
    description: `${meta.tagline} Explore ${meta.name} aerators by HP category at Karthik Traders.`,
    alternates: { canonical: `/aerators/${brandSlug}` },
  };
}

export default async function AeratorBrandPage({
  params,
}: {
  params: Promise<{ brand: string }>;
}) {
  const { brand } = await params;
  const brandSlug = normalizeBrandToSlug(brand);
  if (!brandSlug) {
    notFound();
  }

  const allProducts = await getLiveProductsAction(aeratorSets);
  const brandProducts = allProducts.filter(
    (p) =>
      p.isActive !== false &&
      (p.category === 'aerator-set' || p.category === 'aerators') &&
      normalizeBrandToSlug(p.brand) === brandSlug &&
      Boolean(normalizeHpSlug(resolveHpCategory(p)))
  );

  const meta = AERATOR_BRAND_META[brandSlug];

  return (
    <>
      <JsonLd
        data={categoryJsonLd(brandProducts, {
          categoryTitle: meta.displayName,
          categoryHref: '/aerator-sets',
        })}
      />
      <Suspense fallback={<div className="min-h-screen bg-[#FBFBFB]" />}>
        <AeratorCatalogView
          initialProducts={brandProducts}
          lockedBrand={brandSlug}
          backContext={`/aerators/${brandSlug}`}
        />
      </Suspense>
    </>
  );
}
