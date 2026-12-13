'use client';

import { use, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { aeratorSets, getProductBySlug } from '@/data/products';
import { useLiveProduct, useLiveProducts } from '@/hooks/useLiveProducts';
import { resolveCanonicalAeratorSlug } from '@/lib/aerator-catalog';
import SimpleLoadingScreen from '@/components/ui/SimpleLoadingScreen';
import ProductDetailView from '@/components/products/ProductDetailView';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export default function AeratorSetDetailPage({ params }: ProductPageProps) {
  const { slug } = use(params);
  const router = useRouter();
  const canonicalSlug = resolveCanonicalAeratorSlug(slug);

  useEffect(() => {
    if (canonicalSlug && canonicalSlug !== slug) {
      router.replace(`/aerator-sets/${canonicalSlug}`);
    }
  }, [canonicalSlug, slug, router]);

  const initialProduct = getProductBySlug(canonicalSlug);
  const { product, loading } = useLiveProduct(initialProduct, canonicalSlug);
  const { products: liveAerators } = useLiveProducts(aeratorSets, { skipLoading: true });

  if (loading) {
    return <SimpleLoadingScreen />;
  }

  if (!product) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center bg-[#FBFBFB]">
        <div className="text-center p-8 bg-white rounded-3xl border border-[#E3E8F0] shadow-sm max-w-md">
          <h1 className="text-2xl font-extrabold text-[#0B1A33] mb-3 font-poppins">
            Product Not Found
          </h1>
          <p className="text-sm text-[#5B6880] mb-6">
            The aerator set you are looking for is either discontinued or moved.
          </p>
          <Link
            href="/aerator-sets"
            className="inline-flex h-11 px-6 rounded-full bg-[#C4D9FF] text-[#0B1A33] font-extrabold text-sm hover:bg-[#24365A] hover:text-white transition-colors"
          >
            Browse All Aerator Sets
          </Link>
        </div>
      </div>
    );
  }

  // Related aerator sets: strictly only active, original aerators present in admin panel / DB
  const related = liveAerators.filter((p) => {
    if (p.slug === product.slug || p.id === product.id) return false;
    if (p.isActive === false) return false;
    const isAerator = p.category === 'aerator-set' || p.category === 'aerators';
    return isAerator;
  });

  return (
    <ProductDetailView
      product={product}
      categoryTitle="Aerator Sets"
      categoryHref="/aerator-sets"
      relatedProducts={related}
    />
  );
}
