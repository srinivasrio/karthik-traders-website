'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Product, formatPrice, calculateSavings, getProductBySlug } from '@/data/products';
import { useCart } from '@/context/CartContext';
import ImageModal from '@/components/ui/ImageModal';
import ProductCard from '@/components/products/ProductCard';
import CompareFloatingTray from '@/components/products/CompareFloatingTray';
import ProductDeliveryEstimator from '@/components/delivery/ProductDeliveryEstimator';
import {
  AERATOR_BRAND_META,
  formatHpCategoryLabel,
  normalizeBrandToSlug,
  normalizeHpSlug,
  resolveHpCategory,
  resolveModelNumber,
  resolvePhase,
} from '@/lib/aerator-catalog';
import { trackMetaEvent } from '@/lib/meta-pixel';

interface ProductDetailViewProps {
  product: Product;
  categoryTitle: string;
  categoryHref: string;
  relatedProducts?: Product[];
}

export default function ProductDetailView({
  product,
  categoryTitle,
  categoryHref,
  relatedProducts = [],
}: ProductDetailViewProps) {
  const { cartItems, addToCart, removeFromCart, updateQuantity } = useCart();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [openPanels, setOpenPanels] = useState<Record<string, boolean>>({
    components: true,
    specs: true,
    features: false,
  });

  const [inCompare, setInCompare] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem('kt_compare');
        if (stored) {
          const list = JSON.parse(stored);
          return Array.isArray(list) && list.includes(product.slug);
        }
      } catch { }
    }
    return false;
  });

  const toggleCompare = () => {
    try {
      const stored = localStorage.getItem('kt_compare');
      let list: string[] = stored ? JSON.parse(stored) : [];
      if (!Array.isArray(list)) list = [];

      if (list.includes(product.slug)) {
        list = list.filter((s) => s !== product.slug);
        setInCompare(false);
      } else {
        if (list.length >= 2) {
          list = [list[1], product.slug];
        } else {
          list.push(product.slug);
        }
        setInCompare(true);
      }
      localStorage.setItem('kt_compare', JSON.stringify(list));
      window.dispatchEvent(new CustomEvent('kt-store', { detail: 'kt_compare' }));
    } catch { }
  };

  const images = product.images && product.images.length > 0 ? product.images : ['/images/placeholder.png'];
  const savings = calculateSavings(product.mrp, product.salePrice);
  const cartItem = cartItems.find((item) => item.id === product.id);
  const cartQty = cartItem ? cartItem.quantity : 0;
  const isOutOfStock = product.stock !== undefined && product.stock <= 0;
  const isLimitedStock = product.stock !== undefined && product.stock > 0 && product.stock <= 3;
  const isAerator = product.category === 'aerator-set' || product.category === 'aerators';
  const modelNumber = resolveModelNumber(product);
  const aeratorBrandSlug = isAerator ? normalizeBrandToSlug(product.brand) : null;
  const aeratorHpCode = isAerator ? resolveHpCategory(product) : undefined;
  const aeratorHpSlug = aeratorHpCode ? normalizeHpSlug(aeratorHpCode) : null;
  const aeratorHpLabel = formatHpCategoryLabel(aeratorHpCode);
  const aeratorPhase = isAerator ? resolvePhase(product) : undefined;

  useEffect(() => {
    trackMetaEvent('ViewContent', {
      content_ids: [String(product.slug || product.id)],
      content_name: product.name,
      content_type: 'product',
      content_category: product.category,
      value: Number(product.salePrice || product.mrp || 0),
      currency: 'INR',
    });
  }, [product.id, product.slug, product.name, product.category, product.salePrice, product.mrp]);

  // Extract original components data, falling back to static product catalog
  const staticFallback = getProductBySlug(product.slug);
  const rawComponents =
    product.components && product.components.length > 0
      ? product.components
      : (product.specifications as any)?.components && Array.isArray((product.specifications as any).components)
        ? (product.specifications as any).components
        : staticFallback?.components || [];

  interface ComponentEntry {
    item: string;
    spec: string;
    quantity: string | number;
  }

  const componentsList: ComponentEntry[] = rawComponents.map((comp: any) => ({
    item: String(comp.item || comp.name || 'Component'),
    spec: String(comp.spec || comp.specification || ''),
    quantity: comp.quantity !== undefined && comp.quantity !== null && comp.quantity !== '' ? comp.quantity : '—',
  }));

  const togglePanel = (key: string) => {
    setOpenPanels((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Determine if aerator set or gearboxes/motors
  const cat = (product.category || '').toLowerCase();
  const isGearOrMotor =
    cat === 'gearboxes' ||
    cat === 'bevel-gearbox' ||
    cat === 'worm-gearbox' ||
    cat === 'motors' ||
    cat === 'flange-motor' ||
    cat === 'products';

  // Extract warranty from specifications case-insensitively
  let specWarranty = '';
  if (product.specifications) {
    for (const [k, v] of Object.entries(product.specifications)) {
      if (k.trim().toLowerCase() === 'warranty') {
        specWarranty = String(v || '').trim();
        break;
      }
    }
  }

  // For gearboxes & motors, ONLY use specification warranty from DB; do NOT use any static fallback!
  const rawWarranty = isGearOrMotor
    ? specWarranty
    : (specWarranty || product.warranty || (isAerator ? '1 Year' : ''));

  const formatWarranty = (val: string): string | null => {
    if (!val) return null;
    const s = String(val).trim();
    const lower = s.toLowerCase();
    if (['no', 'none', 'na', 'n/a', 'null', '0', ''].includes(lower)) return null;
    let cleaned = s.replace(/['’]s\b/gi, 's').replace(/\s+/g, ' ').trim();
    if (/^\d+$/.test(cleaned)) {
      return `${cleaned} Months Warranty`;
    }
    if (/^\d+\s*months?$/i.test(cleaned)) {
      const num = cleaned.match(/\d+/)?.[0] || '';
      return `${num} Months Warranty`;
    }
    if (/^\d+\s*years?$/i.test(cleaned)) {
      const num = cleaned.match(/\d+/)?.[0] || '';
      return `${num} Year Warranty`;
    }
    cleaned = cleaned.replace(/1\s+years/i, '1 Year');
    if (lower.includes('warranty')) {
      return cleaned;
    }
    return `${cleaned} Warranty`;
  };

  const warrantyText = formatWarranty(rawWarranty);

  // Per-product warranty & return conditions — the owner's real policy by type.
  const warrantyConditions: string[] = cat.includes('gearbox')
    ? [
        'Covered against manufacturing defects only.',
        'Warranty is void if the gearbox is run without oil, suffers internal water damage, or is damaged by the customer.',
      ]
    : cat === 'motor'
    ? [
        'Covered against manufacturing defects only.',
        'Warranty is void if the motor fails due to running on single-phase current, or is damaged by the customer.',
      ]
    : cat === 'float'
    ? [
        '1 year warranty against defects in any condition, except customer-caused damage.',
      ]
    : [
        'Warranty covers manufacturing defects only; customer-caused damage is not covered.',
      ];

  const waHref = `https://wa.me/918688566023?text=${encodeURIComponent(
    `Hello Karthik Traders, I am interested in: ${product.name} (₹${product.salePrice}). Please share availability and delivery estimate to my location.`
  )}`;

  return (
    <div className="min-h-screen bg-[#FBFBFB] text-[#0B1A33] pb-24">
      <main className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumbs"
          className="mb-6"
        >
          <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#5B6880] list-none p-0 m-0">
            <li className="inline-flex items-center gap-1.5">
              <Link href="/" className="hover:text-[#0B1A33]">Home</Link>
            </li>
            <li className="inline-flex items-center gap-1.5">
              <span aria-hidden="true">/</span>
              <Link href={isAerator ? '/aerators' : categoryHref} className="hover:text-[#0B1A33]">
                {isAerator ? 'Aerators' : categoryTitle}
              </Link>
            </li>
            {isAerator && aeratorBrandSlug && (
              <li className="inline-flex items-center gap-1.5">
                <span aria-hidden="true">/</span>
                <Link href={`/aerators/${aeratorBrandSlug}`} className="hover:text-[#0B1A33]">
                  {AERATOR_BRAND_META[aeratorBrandSlug].name}
                </Link>
              </li>
            )}
            {isAerator && aeratorBrandSlug && aeratorHpSlug && (
              <li className="inline-flex items-center gap-1.5">
                <span aria-hidden="true">/</span>
                <Link href={`/aerators/${aeratorBrandSlug}/${aeratorHpSlug}`} className="hover:text-[#0B1A33]">
                  {aeratorHpLabel}
                </Link>
              </li>
            )}
            <li className="inline-flex items-center gap-1.5 min-w-0">
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="text-[#0B1A33] font-bold truncate max-w-xs sm:max-w-md">
                {modelNumber || product.name}
              </span>
            </li>
          </ol>
        </nav>

        {/* 2-Column Product Detail Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Left Column: Image Gallery */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            {/* Main Image Box */}
            <div className="relative aspect-square w-full rounded-[32px] overflow-hidden bg-transparent border-0 shadow-none flex items-center justify-center p-4 sm:p-6">
              {/* Badges on Image */}
              <div className="absolute top-4 left-4 z-10 flex flex-wrap gap-2 pointer-events-none">
                {(product as any).isBestSeller && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#4F46E5] text-white text-xs font-extrabold shadow-sm">
                    ★ Best Selling
                  </span>
                )}
                {warrantyText && (
                  <span className="px-3 py-1 rounded-full bg-white/95 text-[#0A6C3E] text-xs font-extrabold shadow-xs flex items-center gap-1 border border-[#BDEFD6]">
                    <svg className="w-3.5 h-3.5 text-[#0B7A4B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span>{warrantyText}</span>
                  </span>
                )}
              </div>

              {/* Zoom Button */}
              <button
                type="button"
                onClick={() => setIsZoomOpen(true)}
                aria-label="Open image zoom"
                className="absolute top-4 right-4 z-10 h-10 px-4 rounded-full bg-white/90 backdrop-blur-md text-[#0B1A33] font-bold text-xs flex items-center gap-2 shadow-xs hover:bg-white transition-colors cursor-pointer"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
                </svg>
                <span>Zoom</span>
              </button>

              {/* Display Image - Mixed seamlessly with background without rectangular borders */}
              <img
                src={images[currentImageIndex]}
                alt={product.name}
                style={{
                  mixBlendMode: 'multiply',
                  WebkitMaskImage: 'radial-gradient(ellipse 96% 96% at 50% 50%, black 78%, transparent 100%)',
                  maskImage: 'radial-gradient(ellipse 96% 96% at 50% 50%, black 78%, transparent 100%)',
                }}
                className="w-full h-full object-contain select-none transition-all duration-300"
              />

              {/* Image Carousel Steppers */}
              {images.length > 1 && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 bg-white/90 backdrop-blur-md px-2 py-1 rounded-full shadow-xs">
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)
                    }
                    className="w-8 h-8 rounded-full flex items-center justify-center text-lg font-bold text-[#0B1A33] hover:bg-black/5 cursor-pointer"
                  >
                    ‹
                  </button>
                  <span className="font-mono text-xs font-bold text-[#0B1A33] px-2">
                    {currentImageIndex + 1} / {images.length}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentImageIndex((prev) => (prev + 1) % images.length)
                    }
                    className="w-8 h-8 rounded-full flex items-center justify-center text-lg font-bold text-[#0B1A33] hover:bg-black/5 cursor-pointer"
                  >
                    ›
                  </button>
                </div>
              )}
            </div>

            {/* Thumbnail Strip */}
            {images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-1 no-scrollbar">
                {images.map((img, i) => (
                  <button
                    key={img + i}
                    type="button"
                    onClick={() => setCurrentImageIndex(i)}
                    className={`relative w-20 h-20 rounded-2xl overflow-hidden bg-white/70 border-2 shrink-0 p-2 transition-all cursor-pointer ${i === currentImageIndex
                        ? 'border-[#0B1A33] ring-2 ring-[#0B1A33]/20'
                        : 'border-[#E3E8F0] opacity-70 hover:opacity-100'
                      }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} — view ${i + 1}`}
                      style={{ mixBlendMode: 'multiply' }}
                      className="w-full h-full object-contain"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Sticky Product Info */}
          <div className="lg:col-span-6 min-w-0 flex flex-col gap-5 lg:sticky lg:top-24">
            {/* Meta Tags: Brand, Model & Stock */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
              <span className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full uppercase tracking-wider text-xs sm:text-[13px] font-black shadow-2xs ${
                product.brand === 'aqualion'
                  ? 'bg-[#FFF1D6] text-[#8A4B00] border border-[#FFDFB0]'
                  : product.brand === 'seaboss'
                  ? 'bg-[#E8F9FF] text-[#0B5C86] border border-[#C4D9FF]'
                  : 'bg-slate-100 text-slate-700'
              }`}>
                {product.brand === 'aqualion' ? (
                  <>
                    <img
                      src="/images/logos/aqualion-logo.svg"
                      alt="Aqualion"
                      className="h-6 sm:h-7 w-auto object-contain shrink-0"
                    />
                    <span>Aqualion</span>
                  </>
                ) : product.brand === 'seaboss' ? (
                  <>
                    <img
                      src="/images/logos/seaboss-logo.svg"
                      alt="Sea Boss"
                      className="h-6 sm:h-7 w-auto object-contain shrink-0"
                    />
                    <span>Sea Boss</span>
                  </>
                ) : (
                  <>
                    <span className="w-2 h-2 rounded-full bg-slate-500" />
                    <span>Heavy Duty</span>
                  </>
                )}
              </span>

              {modelNumber && (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#E8F1FF] text-[#1450C8] border border-[#CDE0FF]">
                  <span className="text-[9px] uppercase font-bold text-[#64748B]">Model</span>
                  <span className="text-[#0B1A33] font-black">{modelNumber}</span>
                </span>
              )}

              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full uppercase tracking-wider ${isOutOfStock
                    ? 'bg-[#FEE2E2] text-[#B91C1C]'
                    : isLimitedStock
                      ? 'bg-[#FEF3C7] text-[#92400E]'
                      : 'bg-[#DCFCE7] text-[#15803D]'
                  }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${isOutOfStock ? 'bg-[#B91C1C]' : isLimitedStock ? 'bg-[#92400E]' : 'bg-[#15803D]'
                    }`}
                />
                {isOutOfStock ? 'Out of Stock' : isLimitedStock ? 'Limited Stock' : 'In Stock'}
              </span>

              {aeratorHpLabel && (
                <Link
                  href={aeratorBrandSlug && aeratorHpSlug ? `/aerators/${aeratorBrandSlug}/${aeratorHpSlug}` : '/aerator-sets'}
                  className="inline-flex items-center px-3 py-1 rounded-full bg-[#F1F5F9] text-[#0B1A33] border border-[#E2E8F0] hover:border-[#1450C8] transition-colors"
                >
                  {aeratorHpLabel}
                </Link>
              )}

              {aeratorPhase && (
                <span
                  className={`inline-flex items-center px-3 py-1 rounded-full border ${
                    aeratorPhase === 'Single Phase'
                      ? 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]'
                      : 'bg-[#EEF2FF] text-[#3730A3] border-[#C7D2FE]'
                  }`}
                >
                  {aeratorPhase}
                </span>
              )}

              {product.specifications?.hp && (
                <span className="font-mono text-xs text-[#5B6880] px-2 py-0.5 rounded-md bg-[#EEF2F8]">
                  {product.specifications.hp}
                </span>
              )}
            </div>

            {/* Model Number Hero Highlight if aerator */}
            {modelNumber && isAerator && (
              <div className="flex items-center gap-2 pt-0.5">
                <span className="text-xs uppercase font-extrabold tracking-wider text-[#64748B]">Model:</span>
                <span className="text-xl sm:text-2xl font-black font-poppins text-[#0A2540] tracking-tight bg-[#EEF4FF] px-3.5 py-1 rounded-xl border border-[#CDE0FF]">
                  {modelNumber}
                </span>
              </div>
            )}

            {/* Title - Compact & refined to prevent clutter */}
            <h1 className="text-base sm:text-lg lg:text-xl font-extrabold text-[#0B1A33] tracking-tight font-poppins leading-snug">
              {product.name}
            </h1>

            {/* Price & Primary Action Card */}
            <div className="p-4 sm:p-6 rounded-[24px] bg-white border border-[#E3E8F0] shadow-sm flex flex-col gap-4">
              {/* Primary Section: Price, Add to Cart & Compare structured side-by-side */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3.5 pb-4 border-b border-[#EEF2F8]">
                {/* Price Info */}
                <div className="flex flex-col">
                  <div className="flex items-baseline flex-wrap gap-2 sm:gap-2.5">
                    <span className="text-2xl sm:text-3xl lg:text-3xl font-extrabold text-[#0B1A33] tracking-tight font-poppins">
                      {formatPrice(product.salePrice)}
                    </span>
                    {product.mrp > product.salePrice && (
                      <span className="text-xs sm:text-sm text-[#7C879C] line-through font-medium">
                        MRP {formatPrice(product.mrp)}
                      </span>
                    )}
                  </div>
                  {product.mrp > product.salePrice && (
                    <span className="text-[11px] sm:text-xs font-extrabold text-[#0B7A4B] mt-0.5">
                      You save {formatPrice(product.mrp - product.salePrice)} ({Math.round(((product.mrp - product.salePrice) / product.mrp) * 100)}%)
                    </span>
                  )}
                </div>

                {/* Buttons side-by-side: Add to Cart & Compare */}
                <div className={`${isAerator ? 'grid grid-cols-2' : 'flex'} md:flex md:items-center gap-2.5 w-full md:w-auto`}>
                  {/* Add to Cart button */}
                  <div className="w-full md:w-auto">
                    {cartQty > 0 ? (
                      <div className="h-11 sm:h-12 rounded-full bg-[#1450C8] text-white flex items-center justify-between px-3 shadow-xs md:min-w-[140px]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, cartQty - 1)}
                          className="w-7 h-7 rounded-full flex items-center justify-center text-lg font-extrabold hover:bg-white/20 cursor-pointer"
                        >
                          −
                        </button>
                        <span className="font-mono text-xs sm:text-sm font-extrabold px-1.5">
                          {cartQty} in Cart
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, cartQty + 1)}
                          className="w-7 h-7 rounded-full flex items-center justify-center text-lg font-extrabold hover:bg-white/20 cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        disabled={isOutOfStock}
                        onClick={() =>
                          addToCart({
                            id: product.id,
                            slug: product.slug,
                            name: product.name,
                            model: modelNumber || product.model || product.name,
                            price: product.salePrice,
                            salePrice: product.salePrice,
                            mrp: product.mrp,
                            quantity: 1,
                            image: images[0],
                            images: images,
                            brand: product.brand,
                            category: product.category,
                          } as any)
                        }
                        className="w-full md:w-auto h-11 sm:h-12 px-4 sm:px-6 rounded-full bg-[#1450C8] hover:bg-[#0B3A99] text-white font-extrabold text-xs sm:text-sm transition-all shadow-xs disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                          <line x1="3" y1="6" x2="21" y2="6" />
                          <path d="M16 10a4 4 0 0 1-8 0" />
                        </svg>
                        <span className="whitespace-nowrap">{isOutOfStock ? 'Out of Stock' : 'Add to Cart'}</span>
                      </button>
                    )}
                  </div>

                  {/* Compare Button */}
                  {isAerator && (
                    <button
                      type="button"
                      onClick={toggleCompare}
                      className={`w-full md:w-auto h-11 sm:h-12 px-3 sm:px-5 rounded-full border font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap ${inCompare
                          ? 'border-[#4338CA] bg-[#EEF2FF] text-[#4338CA] shadow-xs'
                          : 'border-[#CBD5E1] bg-white text-[#334155] hover:border-[#0B1A33] hover:text-[#0B1A33]'
                        }`}
                    >
                      <span className={`w-4 h-4 rounded border flex items-center justify-center text-[10px] ${inCompare ? 'border-[#4338CA] bg-[#4338CA] text-white' : 'border-[#94A3B8]'}`}>
                        {inCompare ? '✓' : ''}
                      </span>
                      <span>{inCompare ? 'Compared' : 'Compare'}</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Direct Inquiries: WhatsApp & Call Sales */}
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3 w-full">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-11 sm:h-12 px-2 sm:px-4 rounded-full bg-[#E7F7EE] hover:bg-[#D5F1E1] text-[#0E6B39] font-extrabold text-[11px] sm:text-xs md:text-sm flex items-center justify-center gap-1.5 sm:gap-2 border border-[#BDE5CF] transition-all shadow-xs cursor-pointer select-none"
                >
                  <svg className="w-4 h-4 fill-[#25D366] shrink-0" viewBox="0 0 24 24">
                    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.54 1.771.815 2.786.815 3.181 0 5.767-2.587 5.768-5.766.001-3.18-2.585-5.766-5.763-5.766zm9.969 5.766c0 5.518-4.482 10-10 10-1.749 0-3.388-.452-4.819-1.242l-5.181 1.358 1.385-5.056c-.872-1.488-1.385-3.228-1.385-5.06 0-5.518 4.482-10 10-10 5.518 0 10 4.482 10 10z" />
                  </svg>
                  <span className="whitespace-nowrap font-black tracking-tight">Enquire on WhatsApp</span>
                </a>

                <a
                  href="tel:+918688566023"
                  className="w-full h-11 sm:h-12 px-2 sm:px-4 rounded-full bg-white hover:bg-[#F8FAFD] text-[#0B1A33] font-extrabold text-[11px] sm:text-xs md:text-sm flex items-center justify-center gap-1.5 sm:gap-2 border border-[#CBD5E1] transition-all shadow-xs cursor-pointer select-none"
                >
                  <svg className="w-4 h-4 shrink-0 text-[#1450C8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span className="whitespace-nowrap font-black tracking-tight">Call Sales</span>
                </a>
              </div>
            </div>

            {/* Warranty Callout Banner */}
            {warrantyText && (
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#E3F7EE] text-[#0A4D31]">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#0B7A4B"
                  strokeWidth="2.2"
                  className="shrink-0 mt-0.5"
                >
                  <path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6zM8.5 12l2.5 2.5 4.5-5" />
                </svg>
                <div className="text-xs sm:text-sm leading-relaxed font-semibold">
                  {warrantyText} Comprehensive Factory Warranty with genuine spares support from Karthik Traders Nellore.
                </div>
              </div>
            )}

            {/* Warranty & Return Conditions (owner's real policy by product type) */}
            <div className="p-4 rounded-2xl bg-[#FBFAF5] border border-[#ECE6D6] text-[#4A3F28]">
              <div className="flex items-center gap-2 mb-2">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9A7B2E" strokeWidth="2.2" className="shrink-0">
                  <path d="M10.3 3.3 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.3a2 2 0 0 0-3.4 0Z" />
                  <path d="M12 9v4M12 17h.01" />
                </svg>
                <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wide">Warranty &amp; Returns</span>
              </div>
              <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm leading-relaxed font-medium">
                {warrantyConditions.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
                <li>No change-of-mind returns — sales are final once dispatched. If it arrives damaged or defective, report within 3 days for a free replacement.</li>
              </ul>
              <Link href="/refund-policy" className="inline-block mt-2 text-xs sm:text-sm font-bold text-[#4338CA] hover:underline">
                Full warranty &amp; return policy →
              </Link>
            </div>

            {/* Farm Delivery & Dispatch Policy Estimator */}
            <ProductDeliveryEstimator product={product} />

            {/* Accordion Panels */}
            <div className="flex flex-col border-t border-[#E3E8F0]">
              {/* Components Panel (for aerators) */}
              {isAerator && componentsList.length > 0 && (
                <div className="border-b border-[#E3E8F0]">
                  <button
                    type="button"
                    onClick={() => togglePanel('components')}
                    className="w-full flex justify-between items-center py-4 font-extrabold text-base text-[#0B1A33] text-left cursor-pointer"
                  >
                    <span>Included Components & Parts ({componentsList.length})</span>
                    <span className="w-7 h-7 rounded-full bg-[#E8F9FF] flex items-center justify-center text-sm font-bold">
                      {openPanels.components ? '−' : '+'}
                    </span>
                  </button>

                  {openPanels.components && (
                    <div className="pb-4 animate-[ktFade_0.3s_both]">
                      <div className="rounded-2xl border border-[#E3E8F0] overflow-hidden bg-white text-xs sm:text-sm shadow-xs">
                        <div className="grid grid-cols-12 p-3 font-extrabold bg-[#F8FAFC] border-b border-[#E3E8F0] text-[#5B6880]">
                          <span className="col-span-5 sm:col-span-4">Component</span>
                          <span className="col-span-5 sm:col-span-6">Specification</span>
                          <span className="col-span-2 text-right">Qty</span>
                        </div>
                        <div className="divide-y divide-[#EEF2F8]">
                          {componentsList.map((comp, idx) => (
                            <div key={idx} className="grid grid-cols-12 p-3 items-center hover:bg-[#F8FAFD]/60">
                              <span className="col-span-5 sm:col-span-4 font-bold text-[#0B1A33]">
                                {comp.item}
                              </span>
                              <span className="col-span-5 sm:col-span-6 text-[#5B6880] text-xs sm:text-sm leading-snug">
                                {comp.spec || 'Standard Specification'}
                              </span>
                              <span className="col-span-2 text-right font-mono font-bold text-[#0B1A33]">
                                {comp.quantity}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Technical Specifications Panel */}
              {product.specifications && Object.keys(product.specifications).length > 0 && (
                <div className="border-b border-[#E3E8F0]">
                  <button
                    type="button"
                    onClick={() => togglePanel('specs')}
                    className="w-full flex justify-between items-center py-4 font-extrabold text-base text-[#0B1A33] text-left cursor-pointer"
                  >
                    <span>Technical Specifications</span>
                    <span className="w-7 h-7 rounded-full bg-[#E8F9FF] flex items-center justify-center text-sm font-bold">
                      {openPanels.specs ? '−' : '+'}
                    </span>
                  </button>

                  {openPanels.specs && (
                    <div className="pb-4 animate-[ktFade_0.3s_both] flex flex-col gap-4">
                      {/* General Technical Parameters */}
                      <div className="rounded-2xl border border-[#E3E8F0] overflow-hidden bg-white text-xs sm:text-sm shadow-xs">
                        <div className="divide-y divide-[#EEF2F8]">
                          {(() => {
                            const seenCanonical = new Map<string, string>();
                            const filteredEntries: [string, any][] = [];

                            const hasPaddleCategory = Object.keys(product.specifications).some(
                              (k) => k.trim().toLowerCase() === 'paddle category'
                            );

                            for (const [key, val] of Object.entries(product.specifications)) {
                              const k = key.trim();
                              const lk = k.toLowerCase();
                              // Filter out internal metadata keys and components
                              if ([
                                'features',
                                'images',
                                'brand',
                                'category',
                                'model',
                                'components',
                                'legacy_model',
                                'legacy_slug',
                                'hp_category',
                                'publish_status',
                                'phase',
                              ].includes(lk)) continue;

                              // Avoid showing legacy HP Category when Paddle Category is set
                              if (lk === 'hp category' && hasPaddleCategory) continue;

                              // Canonical key identifier to remove duplicates like 'speed' vs 'speed ( rpm )'
                              const canonical = (lk === 'hp category' ? 'paddle category' : lk)
                                .replace(/[\(\)\[\]]/g, '')
                                .replace(/\b(rpm|amps|kw|hp|volts|hz)\b/gi, '')
                                .replace(/\s+/g, ' ')
                                .trim();

                              if (seenCanonical.has(canonical)) {
                                continue;
                              }
                              seenCanonical.set(canonical, k);
                              filteredEntries.push([k, val]);
                            }

                            return filteredEntries.map(([key, val]) => {
                              const isLegacyHpKey = key.trim().toLowerCase() === 'hp category';
                              const displayKey = isLegacyHpKey
                                ? 'Paddle Category'
                                : key.replace(/([A-Z])/g, ' $1');

                              let displayVal = Array.isArray(val)
                                ? val.map((v) => (typeof v === 'object' ? JSON.stringify(v) : String(v))).join(', ')
                                : typeof val === 'object' && val !== null
                                  ? JSON.stringify(val)
                                  : String(val);

                              if (isLegacyHpKey) {
                                const hpMatch = displayVal.trim().match(/^(\d+)\s*hp(?:\s*aerators?)?$/i);
                                if (hpMatch) {
                                  displayVal = `${hpMatch[1]} Paddle Aerators`;
                                }
                              }

                              return (
                                <div key={key} className="grid grid-cols-12 p-3 items-center hover:bg-[#F8FAFD]/50">
                                  <span className="col-span-5 sm:col-span-4 font-bold text-[#0B1A33] capitalize">
                                    {displayKey}
                                  </span>
                                  <span className="col-span-7 sm:col-span-8 font-mono text-[#3D4A63] text-xs sm:text-sm">
                                    {displayVal}
                                  </span>
                                </div>
                              );
                            });
                          })()}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Features Panel */}
              {product.features && product.features.length > 0 && (
                <div className="border-b border-[#E3E8F0]">
                  <button
                    type="button"
                    onClick={() => togglePanel('features')}
                    className="w-full flex justify-between items-center py-4 font-extrabold text-base text-[#0B1A33] text-left cursor-pointer"
                  >
                    <span>Key Features & Engineering</span>
                    <span className="w-7 h-7 rounded-full bg-[#E8F9FF] flex items-center justify-center text-sm font-bold">
                      {openPanels.features ? '−' : '+'}
                    </span>
                  </button>

                  {openPanels.features && (
                    <div className="pb-4 animate-[ktFade_0.3s_both]">
                      <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-[#3D4A63] font-medium leading-relaxed">
                        {product.features.map((feat, i) => (
                          <li key={i}>{feat}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        {(() => {
          // Filter relatedProducts so old / inactive aerators are NEVER displayed in RECOMMENDED
          const activeRelated = relatedProducts.filter((p) => {
            if (p.slug === product.slug || p.id === product.id) return false;
            if (p.isActive === false) return false;
            // Exclude deprecated aerator slugs not present in admin panel or website
            if (
              p.slug === 'aqualion-2hp-4-paddle-pr20b' ||
              p.slug === 'aqualion-2hp-4-paddle-pr20cmb' ||
              p.slug === 'aqualion-2hp-4-paddle-hv20b' ||
              p.slug === 'aqua-lion-2hp-4-paddle-wheel-aerator-set-hv-20-b'
            ) {
              return false;
            }
            return true;
          });

          if (activeRelated.length === 0) return null;

          return (
            <section className="pt-16 sm:pt-24">
              <div className="flex items-end justify-between gap-4 mb-6">
                <div>
                  <div className="text-xs font-extrabold tracking-widest text-[#4338CA] uppercase mb-1">
                    RECOMMENDED
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1A33] font-poppins">
                    Related {categoryTitle}
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
                {activeRelated.slice(0, 4).map((rel) => (
                  <ProductCard key={rel.id} product={rel} variant={isAerator ? 'aerator' : 'default'} />
                ))}
              </div>
            </section>
          );
        })()}
      </main>

      {/* Fullscreen Zoom Lightbox Modal */}
      <ImageModal
        isOpen={isZoomOpen}
        images={images}
        initialIndex={currentImageIndex}
        onClose={() => setIsZoomOpen(false)}
      />

      {/* Floating Compare Tray */}
      <CompareFloatingTray />
    </div>
  );
}
