import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { aeratorSets } from '@/data/products';
import { getLiveProductsAction } from '@/lib/products-server';
import {
  AERATOR_BRAND_META,
  HP_CATEGORY_META,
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
  params: Promise<{ brand: string; hp: string }>;
}): Promise<Metadata> {
  const { brand, hp } = await params;
  const brandSlug = normalizeBrandToSlug(brand);
  const hpSlug = normalizeHpSlug(hp);
  if (!brandSlug || !hpSlug) return { title: 'Category Not Found' };

  const brandMeta = AERATOR_BRAND_META[brandSlug];
  if (!brandMeta.hpCategories.includes(hpSlug)) {
    return { title: 'Category Not Found' };
  }

  const hpMeta = HP_CATEGORY_META[hpSlug];
  return {
    title: `${brandMeta.name} ${hpMeta.label}`,
    description: `Shop ${brandMeta.name} ${hpMeta.label} in Three Phase and Single Phase configurations from Karthik Traders.`,
    alternates: { canonical: `/aerators/${brandSlug}/${hpSlug}` },
  };
}

export default async function AeratorBrandHpPage({
  params,
}: {
  params: Promise<{ brand: string; hp: string }>;
}) {
  const { brand, hp } = await params;
  const brandSlug = normalizeBrandToSlug(brand);
  const hpSlug = normalizeHpSlug(hp);

  if (!brandSlug || !hpSlug) {
    notFound();
  }

  const brandMeta = AERATOR_BRAND_META[brandSlug];
  if (!brandMeta.hpCategories.includes(hpSlug)) {
    // Reject categories not applicable to the selected brand (e.g. 10HP for SEA BOSS)
    notFound();
  }

  const hpMeta = HP_CATEGORY_META[hpSlug];
  const allProducts = await getLiveProductsAction(aeratorSets);
  const categoryProducts = allProducts.filter(
    (p) =>
      p.isActive !== false &&
      (p.category === 'aerator-set' || p.category === 'aerators') &&
      normalizeBrandToSlug(p.brand) === brandSlug &&
      normalizeHpSlug(resolveHpCategory(p)) === hpSlug
  );

  return (
    <>
      <JsonLd
        data={categoryJsonLd(categoryProducts, {
          categoryTitle: `${brandMeta.name} ${hpMeta.label}`,
          categoryHref: '/aerator-sets',
        })}
      />
      <Suspense fallback={<div className="min-h-screen bg-[#FBFBFB]" />}>
        <AeratorCatalogView
          initialProducts={categoryProducts}
          lockedBrand={brandSlug}
          lockedHp={hpSlug}
          backContext={`/aerators/${brandSlug}/${hpSlug}`}
        />
      </Suspense>
    </>
  );
}
