'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/data/products';
import {
  AERATOR_BRAND_META,
  AeratorBrandSlug,
  getBrandHpCategories,
  getHpCategoryImage,
  HpCategorySlug,
  normalizeBrandToSlug,
  resolveHpCategory,
  normalizeHpSlug,
} from '@/lib/aerator-catalog';

export interface BreadcrumbItem {
  label: string;
  href: string;
  current?: boolean;
}

export function AeratorBreadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumbs" className="mb-4">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#5B6880] list-none p-0 m-0">
        {items.map((item, idx) => (
          <li key={item.href + idx} className="inline-flex items-center gap-1.5 min-w-0">
            {idx > 0 && (
              <span aria-hidden="true" className="text-[#94A3B8] select-none">
                /
              </span>
            )}
            {item.current ? (
              <Link
                href={item.href}
                aria-current="page"
                className="text-[#0B1A33] font-extrabold truncate max-w-[220px] sm:max-w-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1450C8] rounded"
              >
                {item.label}
              </Link>
            ) : (
              <Link
                href={item.href}
                className="hover:text-[#0B1A33] hover:underline underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1450C8] rounded"
              >
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function AeratorBrandCards({ products }: { products: Product[] }) {
  const brands: AeratorBrandSlug[] = ['seaboss', 'aqualion'];

  return (
    <section aria-label="Aerator Brands" className="mb-10">
      <div className="mb-4">
        <p className="text-xs font-extrabold tracking-widest text-[#4338CA] uppercase mb-1">
          SELECT BRAND
        </p>
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1A33] font-poppins tracking-tight">
          Browse Aerators by Brand
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {brands.map((brandSlug) => {
          const meta = AERATOR_BRAND_META[brandSlug];
          const categories = getBrandHpCategories(brandSlug);
          const activeBrandProducts = products.filter(
            (p) =>
              p.isActive !== false &&
              (p.category === 'aerator-set' || p.category === 'aerators') &&
              normalizeBrandToSlug(p.brand) === brandSlug
          );

          return (
            <Link
              key={brandSlug}
              href={`/aerators/${brandSlug}`}
              aria-label={meta.displayName}
              className="group block rounded-[28px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1450C8]"
            >
              <article
                className={`relative h-full rounded-[28px] ${meta.bgClass} border ${meta.borderClass} p-5 sm:p-7 flex flex-col gap-4 overflow-hidden shadow-xs transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-md`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-col items-start gap-2.5 min-w-0">
                    <div className="h-14 sm:h-16 flex items-center">
                      <img
                        src={meta.logo}
                        alt={meta.name}
                        className="h-full w-auto max-w-[180px] sm:max-w-[220px] object-contain object-left"
                      />
                    </div>
                    <span
                      className="px-3 py-1 rounded-full bg-white text-[11px] font-black tracking-wider border border-black/5 shadow-2xs"
                      style={{ color: meta.accentHex }}
                    >
                      {meta.badge}
                    </span>
                  </div>

                  <div className="relative w-28 h-24 sm:w-36 sm:h-28 shrink-0">
                    <Image
                      src={meta.heroImage}
                      alt={meta.displayName}
                      fill
                      sizes="(max-width: 640px) 112px, 144px"
                      className="object-contain drop-shadow-sm transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#0B1A33] font-poppins tracking-tight">
                    {meta.displayName}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] font-medium mt-1 leading-relaxed">
                    {meta.tagline}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {categories.map((c) => (
                    <span
                      key={c.slug}
                      className="px-2.5 py-1 rounded-full bg-white/85 text-[#0B1A33] text-[11px] font-extrabold border border-black/5"
                    >
                      {c.label}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-2 flex items-center justify-between border-t border-black/5">
                  <span className="text-xs font-bold text-[#475569]">
                    {categories.length} HP Categories · {activeBrandProducts.length} Active{' '}
                    {activeBrandProducts.length === 1 ? 'Model' : 'Models'}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#0B1A33] font-extrabold text-xs shadow-2xs group-hover:bg-[#0B1A33] group-hover:text-white transition-colors">
                    <span>Explore {meta.name}</span>
                    <span aria-hidden="true">→</span>
                  </span>
                </div>
              </article>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

interface HpCategoryCardsGridProps {
  brandSlug: AeratorBrandSlug;
  products: Product[];
  selectedHp?: HpCategorySlug | null;
  onSelectHp?: (hpSlug: HpCategorySlug) => void;
  useQueryLinks?: boolean;
}

export function HpCategoryCardsGrid({
  brandSlug,
  products,
  selectedHp = null,
  onSelectHp,
  useQueryLinks = false,
}: HpCategoryCardsGridProps) {
  const brandMeta = AERATOR_BRAND_META[brandSlug];
  const categories = getBrandHpCategories(brandSlug);

  const brandActiveAerators = products.filter(
    (p) =>
      p.isActive !== false &&
      (p.category === 'aerator-set' || p.category === 'aerators') &&
      normalizeBrandToSlug(p.brand) === brandSlug
  );

  const gridColsClass =
    categories.length >= 5
      ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5'
      : 'grid-cols-2 sm:grid-cols-2 md:grid-cols-4';

  return (
    <section aria-label={`${brandMeta.name} HP Categories`} className="mb-8">
      <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
        <div>
          <p className="text-xs font-extrabold tracking-widest text-[#4338CA] uppercase mb-1">
            {brandMeta.name} · HP CATEGORIES
          </p>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1A33] font-poppins tracking-tight">
            Choose Motor HP Category
          </h2>
        </div>
        <span className="text-xs font-bold text-[#5B6880]">
          {categories.length} Categories · Ascending HP Order
        </span>
      </div>

      <div className={`grid ${gridColsClass} gap-3 sm:gap-4`}>
        {categories.map((cat) => {
          const count = brandActiveAerators.filter((p) => {
            const pHp = normalizeHpSlug(resolveHpCategory(p));
            return pHp === cat.slug;
          }).length;

          const isSelected = selectedHp === cat.slug;
          const cardImage = getHpCategoryImage(brandSlug, cat.slug);
          const href = useQueryLinks
            ? `/aerator-sets?brand=${brandSlug}&hp=${cat.slug}`
            : `/aerators/${brandSlug}/${cat.slug}`;

          const cardInner = (
            <article
              className={`h-full rounded-[24px] p-4 sm:p-5 flex flex-col justify-between gap-3 border transition-all duration-300 ${
                isSelected
                  ? 'bg-[#0B1A33] text-white border-[#0B1A33] shadow-md -translate-y-0.5'
                  : `${brandMeta.bgClass} ${brandMeta.borderClass} text-[#0B1A33] hover:-translate-y-1 hover:shadow-md`
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-black tracking-wide ${
                    isSelected
                      ? 'bg-white/15 text-white'
                      : 'bg-white text-[#0B1A33] border border-black/5 shadow-2xs'
                  }`}
                >
                  {cat.code}
                </span>
                <span
                  className={`text-[11px] font-bold ${
                    isSelected ? 'text-[#C4D9FF]' : 'text-[#5B6880]'
                  }`}
                >
                  {count > 0 ? `${count} ${count === 1 ? 'Model' : 'Models'}` : 'Upcoming'}
                </span>
              </div>

              <div className="relative w-full aspect-[4/3] rounded-2xl bg-white/75 flex items-center justify-center p-2.5 overflow-hidden">
                <Image
                  src={cardImage}
                  alt={`${brandMeta.name} ${cat.label}`}
                  fill
                  sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 220px"
                  className="object-contain p-2 transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="flex items-center justify-between gap-2 pt-1">
                <div className="min-w-0">
                  <h3
                    className={`text-base sm:text-lg font-extrabold font-poppins tracking-tight truncate ${
                      isSelected ? 'text-white' : 'text-[#0B1A33]'
                    }`}
                  >
                    {cat.label}
                  </h3>
                  <p
                    className={`text-[11px] font-medium truncate ${
                      isSelected ? 'text-[#C4D9FF]' : 'text-[#5B6880]'
                    }`}
                  >
                    {brandMeta.name}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 ${
                    isSelected
                      ? 'bg-white text-[#0B1A33]'
                      : 'bg-white text-[#0B1A33] shadow-2xs'
                  }`}
                >
                  →
                </span>
              </div>
            </article>
          );

          if (onSelectHp) {
            return (
              <Link
                key={cat.slug}
                href={href}
                aria-label={`${brandMeta.name} ${cat.label}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectHp(cat.slug);
                }}
                className="group block h-full rounded-[24px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1450C8]"
              >
                {cardInner}
              </Link>
            );
          }

          return (
            <Link
              key={cat.slug}
              href={href}
              aria-label={`${brandMeta.name} ${cat.label}`}
              className="group block h-full rounded-[24px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1450C8]"
            >
              {cardInner}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
