'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Product } from '@/data/products';
import { useLiveProducts } from '@/hooks/useLiveProducts';
import ProductGrid from '@/components/products/ProductGrid';
import BrandFilter from '@/components/products/BrandFilter';
import FilterDropdown, { SortOption } from '@/components/ui/FilterDropdown';
import CompareFloatingTray from '@/components/products/CompareFloatingTray';
import {
  AeratorBreadcrumbs,
  BreadcrumbItem,
} from '@/components/products/AeratorCategoryDirectory';
import {
  AERATOR_BRAND_META,
  AeratorBrandSlug,
  getBrandHpCategories,
  HP_CATEGORY_META,
  HpCategorySlug,
  normalizeBrandToSlug,
  normalizeHpSlug,
  resolveHpCategory,
  resolvePhase,
} from '@/lib/aerator-catalog';
import { CONTACT_INFO } from '@/data/kt-ui';

interface AeratorCatalogViewProps {
  initialProducts: Product[];
  lockedBrand?: AeratorBrandSlug;
  lockedHp?: HpCategorySlug;
  syncQueryParams?: boolean;
  backContext?: string;
}

export default function AeratorCatalogView({
  initialProducts,
  lockedBrand,
  lockedHp,
  syncQueryParams = false,
  backContext = '/aerator-sets',
}: AeratorCatalogViewProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const brandQueryParam = normalizeBrandToSlug(searchParams.get('brand'));
  const hpQueryParam = normalizeHpSlug(searchParams.get('hp'));
  const phaseQueryParam = searchParams.get('phase');

  const [prevBrandParam, setPrevBrandParam] = useState(brandQueryParam);
  const [prevHpParam, setPrevHpParam] = useState(hpQueryParam);
  const [selectedBrand, setSelectedBrand] = useState<'all' | AeratorBrandSlug>(
    lockedBrand || brandQueryParam || 'all'
  );
  const [selectedHp, setSelectedHp] = useState<'all' | HpCategorySlug>(
    lockedHp || hpQueryParam || 'all'
  );
  const [sortBy, setSortBy] = useState<SortOption>('price-low');

  const activePhaseFilter =
    phaseQueryParam === 'Single Phase' || phaseQueryParam === 'Three Phase'
      ? phaseQueryParam
      : null;

  const { products } = useLiveProducts(initialProducts, {
    skipLoading: true,
  });

  if (!lockedBrand && syncQueryParams && brandQueryParam !== prevBrandParam) {
    setPrevBrandParam(brandQueryParam);
    setSelectedBrand(brandQueryParam || 'all');
  }
  if (!lockedHp && syncQueryParams && hpQueryParam !== prevHpParam) {
    setPrevHpParam(hpQueryParam);
    setSelectedHp(hpQueryParam || 'all');
  }

  const effectiveBrand = lockedBrand || selectedBrand;
  const effectiveHp = lockedHp || selectedHp;

  const updateUrlParam = (key: string, value: string | null) => {
    if (!syncQueryParams || typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    if (!value || value === 'all') params.delete(key);
    else params.set(key, value);
    const newUrl = `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}`;
    window.history.replaceState(null, '', newUrl);
  };

  const handleBrandSelect = (b: 'all' | 'aqualion' | 'seaboss' | 'custom') => {
    const nextBrand: 'all' | AeratorBrandSlug =
      b === 'aqualion' || b === 'seaboss' ? b : 'all';

    if (lockedBrand) {
      if (nextBrand === 'all') {
        router.push('/aerators');
      } else {
        router.push(`/aerators/${nextBrand}`);
      }
      return;
    }

    setSelectedBrand(nextBrand);
    // Reset HP if invalid for selected brand
    if (nextBrand !== 'all' && selectedHp !== 'all') {
      const allowed = AERATOR_BRAND_META[nextBrand].hpCategories;
      if (!allowed.includes(selectedHp)) {
        setSelectedHp('all');
        updateUrlParam('hp', null);
      }
    }
    updateUrlParam('brand', nextBrand === 'all' ? null : nextBrand);
  };

  const handleHpSelect = (hp: 'all' | HpCategorySlug) => {
    if (lockedHp && lockedBrand) {
      if (hp === 'all' || hp === lockedHp) {
        router.push(`/aerators/${lockedBrand}`);
      } else {
        router.push(`/aerators/${lockedBrand}/${hp}`);
      }
      return;
    }
    setSelectedHp(hp);
    updateUrlParam('hp', hp === 'all' ? null : hp);
  };

  // Valid Paddle options for filter bar (2, 4, 6, 8 Paddle — 10HP removed from filter buttons)
  const availablePaddleOptions = useMemo(() => {
    const base =
      effectiveBrand !== 'all'
        ? getBrandHpCategories(effectiveBrand)
        : Object.values(HP_CATEGORY_META).sort((a, b) => a.order - b.order);

    const paddleNames: Record<string, string> = {
      '2hp': '2 Paddle',
      '4hp': '4 Paddle',
      '6hp': '6 Paddle',
      '8hp': '8 Paddle',
    };

    return base
      .filter((cat) => cat.slug !== '10hp')
      .map((cat) => ({
        ...cat,
        paddleLabel: paddleNames[cat.slug] || `${cat.order} Paddle`,
      }));
  }, [effectiveBrand]);

  // Base active aerator list
  const activeAerators = useMemo(() => {
    return products.filter((p) => {
      if (p.isActive === false) return false;
      return p.category === 'aerator-set' || p.category === 'aerators';
    });
  }, [products]);

  // Combined filter pipeline: Brand + HP Category (+ optional URL phase param)
  const filteredProducts = useMemo(() => {
    return activeAerators.filter((product) => {
      if (effectiveBrand !== 'all') {
        const pBrand = normalizeBrandToSlug(product.brand);
        if (pBrand !== effectiveBrand) return false;
      }

      if (effectiveHp !== 'all') {
        const pHp = normalizeHpSlug(resolveHpCategory(product));
        if (pHp !== effectiveHp) return false;
      }

      if (activePhaseFilter) {
        const pPhase = resolvePhase(product);
        if (pPhase !== activePhaseFilter) return false;
      }

      return true;
    });
  }, [activeAerators, effectiveBrand, effectiveHp, activePhaseFilter]);

  const sortedProducts = useMemo(() => {
    return [...filteredProducts].sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.salePrice - b.salePrice;
        case 'price-high':
          return b.salePrice - a.salePrice;
        case 'name-asc':
          return a.name.localeCompare(b.name);
        case 'name-desc':
          return b.name.localeCompare(a.name);
        default:
          return 0;
      }
    });
  }, [filteredProducts, sortBy]);

  const hasResettableSelection =
    (!lockedHp && selectedHp !== 'all') || (!lockedBrand && selectedBrand !== 'all');

  const clearSelection = () => {
    if (!lockedBrand) {
      setSelectedBrand('all');
      updateUrlParam('brand', null);
    }
    if (!lockedHp) {
      setSelectedHp('all');
      updateUrlParam('hp', null);
    }
    setSortBy('price-low');
  };

  // Build Breadcrumbs
  const breadcrumbs: BreadcrumbItem[] = [
    { label: 'Home', href: '/' },
    {
      label: 'Aerators',
      href: '/aerators',
      current: effectiveBrand === 'all' && effectiveHp === 'all',
    },
  ];
  if (effectiveBrand !== 'all') {
    const brandMeta = AERATOR_BRAND_META[effectiveBrand];
    breadcrumbs.push({
      label: brandMeta.name,
      href: `/aerators/${effectiveBrand}`,
      current: effectiveHp === 'all',
    });
  }
  if (effectiveHp !== 'all') {
    const hpMeta = HP_CATEGORY_META[effectiveHp];
    breadcrumbs.push({
      label: hpMeta.label,
      href:
        effectiveBrand !== 'all'
          ? `/aerators/${effectiveBrand}/${effectiveHp}`
          : `/aerator-sets?hp=${effectiveHp}`,
      current: true,
    });
  }

  const brandMeta = effectiveBrand !== 'all' ? AERATOR_BRAND_META[effectiveBrand] : null;
  const hpMeta = effectiveHp !== 'all' ? HP_CATEGORY_META[effectiveHp] : null;

  const activeHpStyle =
    effectiveBrand === 'aqualion'
      ? 'bg-[#D9650A] text-white border-[#D9650A] shadow-xs'
      : effectiveBrand === 'seaboss'
        ? 'bg-[#1450C8] text-white border-[#1450C8] shadow-xs'
        : 'bg-[#0B1A33] text-white border-[#0B1A33] shadow-xs';

  const paddleButtonsBar =
    availablePaddleOptions.length > 0 ? (
      <div
        role="group"
        aria-label="Filter by Paddle"
        className="flex flex-wrap items-center gap-1.5 w-full"
      >
        {availablePaddleOptions.map((cat) => {
          const isSelected = effectiveHp === cat.slug;
          return (
            <button
              key={cat.slug}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleHpSelect(effectiveHp === cat.slug ? 'all' : cat.slug)}
              className={`h-8 px-2 sm:px-3 rounded-lg text-[11px] sm:text-xs font-bold tracking-tight border transition-all cursor-pointer flex-1 whitespace-nowrap flex items-center justify-center ${
                isSelected
                  ? activeHpStyle
                  : 'bg-white text-[#3D4A63] border-[#E3E8F0] shadow-2xs hover:text-[#0B1A33]'
              }`}
            >
              {cat.paddleLabel}
            </button>
          );
        })}
      </div>
    ) : null;

  return (
    <div className="min-h-screen bg-[#FBFBFB] text-[#0B1A33] pb-24">
      {/* Top Breadcrumb Header */}
      <section className="bg-[#FBFBFB] pt-6 pb-3">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <AeratorBreadcrumbs items={breadcrumbs} />

            {lockedHp && brandMeta && (
              <Link
                href={`/aerators/${brandMeta.slug}`}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#1450C8] hover:text-[#0B1A33] transition-colors mb-4"
              >
                <span aria-hidden="true">←</span>
                <span>Back to {brandMeta.name}</span>
              </Link>
            )}
          </div>

          {lockedHp && brandMeta && hpMeta && (
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#0B1A33] font-poppins tracking-tight pb-2">
              {brandMeta.name} {hpMeta.paddleLabel}
            </h1>
          )}
          {lockedBrand && !lockedHp && brandMeta && (
            <h1 className="sr-only">{brandMeta.displayName}</h1>
          )}
        </div>
      </section>

      {/* Brand Selector Sticky Bar with compact Paddle buttons directly underneath */}
      <BrandFilter
        selectedBrand={effectiveBrand}
        onSelectBrand={handleBrandSelect}
        showCustom={false}
        filterAction={<FilterDropdown sortBy={sortBy} onSortChange={setSortBy} />}
        subFilter={paddleButtonsBar}
      >
        <span className="text-xs sm:text-sm font-bold text-[#5B6880]">
          {sortedProducts.length} of {activeAerators.length} models
        </span>
      </BrandFilter>

      {/* Main Content Container */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {/* Product Grid or Empty State */}
        {sortedProducts.length > 0 ? (
          <ProductGrid
            products={sortedProducts}
            cardVariant="aerator"
            backContext={backContext}
          />
        ) : (
          <div className="rounded-[28px] border-2 border-dashed border-[#C4D9FF] bg-white p-8 sm:p-12 text-center flex flex-col items-center gap-4 my-6">
            <span className="w-14 h-14 rounded-2xl bg-[#E8F9FF] text-[#0B1A33] flex items-center justify-center text-2xl">
              📦
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#0B1A33] font-poppins">
              {brandMeta ? `${brandMeta.name} ` : ''}
              {hpMeta ? hpMeta.paddleLabel : 'Models'} — Coming Soon
            </h3>
            <p className="text-sm text-[#5B6880] max-w-lg leading-relaxed font-medium">
              Specifications and pricing for this paddle category are currently being finalized before publishing.
              Contact Karthik on{' '}
              <a href={CONTACT_INFO.sales.tel} className="text-[#1450C8] font-bold">
                {CONTACT_INFO.sales.phone}
              </a>{' '}
              for availability and direct farm quotes.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 mt-1">
              <a
                href={CONTACT_INFO.sales.wa}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 px-6 rounded-full bg-[#E3F7EE] text-[#0B7A4B] border border-[#BDE5CF] font-extrabold text-sm inline-flex items-center justify-center hover:bg-[#D0F2E3] transition-colors"
              >
                Enquire on WhatsApp
              </a>
              {hasResettableSelection && (
                <button
                  type="button"
                  onClick={clearSelection}
                  className="h-11 px-6 rounded-full bg-[#C4D9FF] hover:bg-[#24365A] hover:text-white text-[#0B1A33] font-extrabold text-sm transition-colors cursor-pointer"
                >
                  Show all models
                </button>
              )}
              {lockedHp && brandMeta && (
                <Link
                  href={`/aerators/${brandMeta.slug}`}
                  className="h-11 px-6 rounded-full bg-[#C4D9FF] hover:bg-[#24365A] hover:text-white text-[#0B1A33] font-extrabold text-sm inline-flex items-center justify-center transition-colors"
                >
                  ← Back to {brandMeta.name} Categories
                </Link>
              )}
            </div>
          </div>
        )}
      </div>

      <CompareFloatingTray />
    </div>
  );
}
