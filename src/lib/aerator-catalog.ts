// Centralized Aerator Brand, HP Category, Phase, Search & Legacy Alias Definitions
// Hierarchy: Aerators -> Brand -> HP Category -> Products

export type AeratorBrandSlug = 'seaboss' | 'aqualion';
export type HpCategoryCode = '2HP' | '4HP' | '6HP' | '8HP' | '10HP';
export type HpCategorySlug = '2hp' | '4hp' | '6hp' | '8hp' | '10hp';
export type AeratorPhase = 'Three Phase' | 'Single Phase';

export interface HpCategoryMeta {
  code: HpCategoryCode;
  slug: HpCategorySlug;
  label: string;
  paddleLabel: string;
  order: number;
  image: string;
  description: string;
}

export interface AeratorBrandMeta {
  slug: AeratorBrandSlug;
  brandKey: 'seaboss' | 'aqualion';
  name: string;
  displayName: string;
  tagline: string;
  badge: string;
  logo: string;
  heroImage: string;
  bgClass: string;
  borderClass: string;
  accentHex: string;
  hpCategories: HpCategorySlug[];
}

export const HP_CATEGORY_META: Record<HpCategorySlug, HpCategoryMeta> = {
  '2hp': {
    code: '2HP',
    slug: '2hp',
    label: '2 Paddle',
    paddleLabel: '2 Paddle',
    order: 2,
    image: '/images/categories/aerator_sets_cat.png',
    description: 'Compact 2 Paddle aerator models built for smaller & nursery aquaculture ponds.',
  },
  '4hp': {
    code: '4HP',
    slug: '4hp',
    label: '4 Paddle',
    paddleLabel: '4 Paddle',
    order: 4,
    image: '/images/categories/aerator-sets-1.png',
    description: 'Core 4 Paddle aerator range in Three Phase and Single Phase configurations.',
  },
  '6hp': {
    code: '6HP',
    slug: '6hp',
    label: '6 Paddle',
    paddleLabel: '6 Paddle',
    order: 6,
    image: '/assets/hero-aerator-card-t.png',
    description: 'Higher-capacity 6 Paddle aerators for deeper ponds and stronger water circulation.',
  },
  '8hp': {
    code: '8HP',
    slug: '8hp',
    label: '8 Paddle',
    paddleLabel: '8 Paddle',
    order: 8,
    image: '/assets/aerator-card-clean.png',
    description: 'Heavy-duty 8 Paddle aerators engineered for intensive commercial shrimp farming.',
  },
  '10hp': {
    code: '10HP',
    slug: '10hp',
    label: '10 Paddle',
    paddleLabel: '10 Paddle',
    order: 10,
    image: '/images/products/Aerator sets/Aqualion/AQUA LION 2HP 4 Paddle Wheel Aerator Set.png',
    description: 'Maximum-output 10 Paddle Aqua Lion aerator for large-acreage high-density ponds.',
  },
};

export const AERATOR_BRAND_META: Record<AeratorBrandSlug, AeratorBrandMeta> = {
  seaboss: {
    slug: 'seaboss',
    brandKey: 'seaboss',
    name: 'SEA BOSS',
    displayName: 'SEA BOSS Aerators',
    tagline: 'Budget-friendly high-performance aerators engineered for reliable pond oxygenation and ROI.',
    badge: 'HIGH PERFORMANCE',
    logo: '/images/logos/seaboss-logo.svg',
    heroImage: '/images/products/Aerator sets/Sea boss/Sea Boss Generic.png',
    bgClass: 'bg-[#E8F9FF]',
    borderClass: 'border-[#C4D9FF]',
    accentHex: '#0B5C86',
    hpCategories: ['2hp', '4hp', '6hp', '8hp'],
  },
  aqualion: {
    slug: 'aqualion',
    brandKey: 'aqualion',
    name: 'AQUA LION',
    displayName: 'AQUA LION Aerators',
    tagline: 'Premium corrosion-resistant aerators built with SS 304 frames and heavy-duty motors for 24/7 duty.',
    badge: 'PREMIUM QUALITY',
    logo: '/images/logos/aqualion-logo.svg',
    heroImage: '/images/products/Aerator sets/Aqualion/AQUA LION 2HP 4 Paddle Wheel Aerator Set.png',
    bgClass: 'bg-[#FFF4E3]',
    borderClass: 'border-[#FFDFB0]',
    accentHex: '#8A4B00',
    hpCategories: ['2hp', '4hp', '6hp', '8hp', '10hp'],
  },
};

export function normalizeBrandToSlug(brand?: string | null): AeratorBrandSlug | null {
  const b = (brand || '').toLowerCase().trim();
  if (b === 'seaboss' || b === 'sea boss' || b === 'sea-boss') return 'seaboss';
  if (b === 'aqualion' || b === 'aqua lion' || b === 'aqua-lion') return 'aqualion';
  return null;
}

export function normalizeHpSlug(hp?: string | null): HpCategorySlug | null {
  if (!hp) return null;
  const cleaned = hp.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (cleaned === '2hp' || cleaned === '2hpaerators' || cleaned === '2paddle' || cleaned === '2') return '2hp';
  if (cleaned === '4hp' || cleaned === '4hpaerators' || cleaned === '4paddle' || cleaned === '4') return '4hp';
  if (cleaned === '6hp' || cleaned === '6hpaerators' || cleaned === '6paddle' || cleaned === '6') return '6hp';
  if (cleaned === '8hp' || cleaned === '8hpaerators' || cleaned === '8paddle' || cleaned === '8') return '8hp';
  if (cleaned === '10hp' || cleaned === '10hpaerators' || cleaned === '10paddle' || cleaned === '10') return '10hp';
  return null;
}

export function getBrandHpCategories(brandSlug: AeratorBrandSlug): HpCategoryMeta[] {
  const meta = AERATOR_BRAND_META[brandSlug];
  if (!meta) return [];
  return meta.hpCategories
    .map((hpSlug) => HP_CATEGORY_META[hpSlug])
    .sort((a, b) => a.order - b.order);
}

export function getHpCategoryImage(brandSlug: AeratorBrandSlug, hpSlug: HpCategorySlug): string {
  if (brandSlug === 'seaboss') {
    if (hpSlug === '2hp') return '/images/products/Aerator sets/Sea boss/Sea Boss Generic 2.png';
    if (hpSlug === '4hp') return '/images/products/Aerator sets/Sea boss/Sea Boss Generic.png';
    if (hpSlug === '6hp') return '/images/categories/aerator-sets-1.png';
    return '/images/categories/aerator_sets_cat.png';
  }
  if (hpSlug === '2hp') return '/images/products/Aerator sets/Aqualion/AQUA LION 2HP 4 Paddle Wheel Aerator Set copy.png';
  if (hpSlug === '4hp') return '/images/products/Aerator sets/Aqualion/AQUA LION 2HP 4 Paddle Wheel Aerator Set.png';
  if (hpSlug === '6hp') return '/images/products/Aerator sets/Aqualion/AQUA LION 2HP 4 Paddle Wheel Aerator Set copy 2.png';
  if (hpSlug === '8hp') return '/assets/hero-aerator-card-t.png';
  return '/images/categories/aerator_sets_cat.png';
}

// Single Phase models per Section 5 rules
export const SINGLE_PHASE_MODELS = new Set([
  'SB - PR 14 B - SP',
  'AQL - PR 14 BX - SP',
]);

// Legacy slug -> new slug redirects & alias resolution
export const LEGACY_SLUG_TO_NEW: Record<string, string> = {
  'seaboss-2hp-4-paddle-hv13w': 'seaboss-4hp-sb-hv-14-w',
  'seaboss-2hp-4-paddle-hv13b': 'seaboss-4hp-sb-hv-14-b',
  'seaboss-2hp-4-paddle-pr14w': 'seaboss-4hp-sb-pr-14-w',
  'seaboss-2hp-4-paddle-pr14b': 'seaboss-4hp-sb-pr-14-b',
  'seaboss-2hp-4-paddle-pr14bss': 'seaboss-4hp-sb-pr-14-bx',
  'aqua-lion-2hp-4-paddle-wheel-aerator-set-pr-20-n-t': 'aqualion-4hp-aql-pr-14-bx',
  'aqualion-2hp-4-paddle-pr20b': 'aqualion-4hp-aql-pr-14-bx',
  'aqualion-2hp-4-paddle-pr20nb': 'aqualion-4hp-aql-pr-14-bx-ultra',
};

export const NEW_SLUG_TO_LEGACY_SLUGS: Record<string, string[]> = {
  'seaboss-4hp-sb-hv-14-w': ['seaboss-2hp-4-paddle-hv13w'],
  'seaboss-4hp-sb-hv-14-b': ['seaboss-2hp-4-paddle-hv13b'],
  'seaboss-4hp-sb-pr-14-w': ['seaboss-2hp-4-paddle-pr14w'],
  'seaboss-4hp-sb-pr-14-b': ['seaboss-2hp-4-paddle-pr14b'],
  'seaboss-4hp-sb-pr-14-bx': ['seaboss-2hp-4-paddle-pr14bss'],
  'aqualion-4hp-aql-pr-14-bx': [
    'aqua-lion-2hp-4-paddle-wheel-aerator-set-pr-20-n-t',
    'aqualion-2hp-4-paddle-pr20b',
  ],
  'aqualion-4hp-aql-pr-14-bx-ultra': ['aqualion-2hp-4-paddle-pr20nb'],
};

export const LEGACY_SHORT_ID_TO_NEW_SLUG: Record<string, string> = {
  'seaboss-hv13w': 'seaboss-4hp-sb-hv-14-w',
  'seaboss-hv13b': 'seaboss-4hp-sb-hv-14-b',
  'seaboss-pr14w': 'seaboss-4hp-sb-pr-14-w',
  'seaboss-pr14b': 'seaboss-4hp-sb-pr-14-b',
  'seaboss-pr14bss': 'seaboss-4hp-sb-pr-14-bx',
  'aqualion-pr20b': 'aqualion-4hp-aql-pr-14-bx',
  'aqualion-pr20ult': 'aqualion-4hp-aql-pr-14-bx-ultra',
};

export function resolveCanonicalAeratorSlug(slug: string): string {
  const cleaned = (slug || '').trim();
  return LEGACY_SLUG_TO_NEW[cleaned] || LEGACY_SHORT_ID_TO_NEW_SLUG[cleaned] || cleaned;
}

// Migration timestamp for preserving pre-migration historical order/invoice snapshots
export const AERATOR_MIGRATION_CUTOFF_ISO = '2026-12-13T19:14:00.000Z';

export const HISTORICAL_ORDER_SNAPSHOTS: Record<string, { name: string; model: string }> = {
  '4a25a9b4-acf3-4e0b-a023-29852be6ca48': {
    name: 'SEA BOSS 2HP 4 PADDLE WHEEL AERATOR SET WITH ( 6.2 KG FLT \\ SS 7.3 KG FRM ) (HV 13 W)',
    model: 'HV 13 W',
  },
  'seaboss-2hp-4-paddle-hv13w': {
    name: 'SEA BOSS 2HP 4 PADDLE WHEEL AERATOR SET WITH ( 6.2 KG FLT \\ SS 7.3 KG FRM ) (HV 13 W)',
    model: 'HV 13 W',
  },
  '7150a6b5-6a6a-43b8-b3a9-86b481e7f1de': {
    name: 'SEA BOSS 2HP 4 PADDLE WHEEL AERATOR SET WITH ( 6.2 KG FLT \\ SS 7.3 KG FRM ) (HV 13 B)',
    model: 'HV 13 B',
  },
  'seaboss-2hp-4-paddle-hv13b': {
    name: 'SEA BOSS 2HP 4 PADDLE WHEEL AERATOR SET WITH ( 6.2 KG FLT \\ SS 7.3 KG FRM ) (HV 13 B)',
    model: 'HV 13 B',
  },
  'd83fc682-fcff-40ec-ace3-6b368887bf7e': {
    name: 'SEA BOSS 2HP 4 PADDLE WHEEL AERATOR SET WITH ( SS 202 8 KG FRM \\ 6.5 KG FLT ) (PR 14 W)',
    model: 'PR 14 W',
  },
  'seaboss-2hp-4-paddle-pr14w': {
    name: 'SEA BOSS 2HP 4 PADDLE WHEEL AERATOR SET WITH ( SS 202 8 KG FRM \\ 6.5 KG FLT ) (PR 14 W)',
    model: 'PR 14 W',
  },
  '65826a19-b3e1-4273-9ed5-dc596bb5f1db': {
    name: 'SEA BOSS 2HP 4 PADDLE WHEEL AERATOR SET WITH ( SS 202 8 KG FRM \\ 6.5 KG FLT ) (PR 14 B)',
    model: 'PR 14 B',
  },
  'seaboss-2hp-4-paddle-pr14b': {
    name: 'SEA BOSS 2HP 4 PADDLE WHEEL AERATOR SET WITH ( SS 202 8 KG FRM \\ 6.5 KG FLT ) (PR 14 B)',
    model: 'PR 14 B',
  },
  '6479c83b-29dd-4827-baed-6cafbef609bd': {
    name: 'SEA BOSS 2HP 4 PADDLE WHEEL AERATOR SET WITH ( SS 304 8 KG FRM \\ 6.5 KG FLT ) (PR 14 BSS)',
    model: 'PR 14 BSS',
  },
  'seaboss-2hp-4-paddle-pr14bss': {
    name: 'SEA BOSS 2HP 4 PADDLE WHEEL AERATOR SET WITH ( SS 304 8 KG FRM \\ 6.5 KG FLT ) (PR 14 BSS)',
    model: 'PR 14 BSS',
  },
  'dbd03f32-ba0c-48a6-b33a-1f3435e4683d': {
    name: 'AQUA LION 2HP 4 PADDLE WHEEL AERATOR SET WITH ( SS 304 8 KG FRM \\ 7 KG IMP FLT ) (PR 20 B)',
    model: 'PR 20 B',
  },
  'aqua-lion-2hp-4-paddle-wheel-aerator-set-pr-20-n-t': {
    name: 'AQUA LION 2HP 4 PADDLE WHEEL AERATOR SET WITH ( SS 304 8 KG FRM \\ 7 KG IMP FLT ) (PR 20 B)',
    model: 'PR 20 B',
  },
  'aqualion-2hp-4-paddle-pr20b': {
    name: 'AQUA LION 2HP 4 PADDLE WHEEL AERATOR SET WITH ( SS 304 8 KG FRM \\ 7 KG IMP FLT ) (PR 20 B)',
    model: 'PR 20 B',
  },
  '60c151a1-d012-4a48-bbf8-922c432d0bf7': {
    name: 'AQUA LION 2HP 4 PADDLE WHEEL AERATOR SET WITH ( SS 304 9 KG FRM \\ 7 KG IMP FLT ) (PR 20 ULT)',
    model: 'PR 20 ULT',
  },
  'aqualion-2hp-4-paddle-pr20nb': {
    name: 'AQUA LION 2HP 4 PADDLE WHEEL AERATOR SET WITH ( SS 304 9 KG FRM \\ 7 KG IMP FLT ) (PR 20 ULT)',
    model: 'PR 20 ULT',
  },
};

export function resolveOrderItemDisplayName(params: {
  productId?: string;
  orderCreatedAt?: string;
  liveProductName?: string;
  storedProductName?: string;
}): string {
  const { productId, orderCreatedAt, liveProductName, storedProductName } = params;
  if (storedProductName) return storedProductName;
  if (productId && orderCreatedAt) {
    const orderTime = new Date(orderCreatedAt).getTime();
    const cutoffTime = new Date(AERATOR_MIGRATION_CUTOFF_ISO).getTime();
    if (!Number.isNaN(orderTime) && orderTime < cutoffTime) {
      const snap = HISTORICAL_ORDER_SNAPSHOTS[productId];
      if (snap) return snap.name;
    }
  }
  return liveProductName || productId || 'Aquaculture Product';
}

export interface AeratorSpecLike {
  model?: string | null;
  legacyModel?: string | null;
  hpCategory?: string | null;
  phase?: string | null;
  name?: string | null;
  brand?: string | null;
  category?: string | null;
  specifications?: Record<string, unknown> | null;
}

export function resolveModelNumber(product: AeratorSpecLike | null | undefined): string {
  if (!product) return '';
  const specs = product.specifications || {};
  return String(
    specs['Model number'] ||
      specs['Model Number'] ||
      specs.model ||
      specs.Model ||
      product.model ||
      product.name?.match(/\(([^)]+)\)/)?.[1] ||
      ''
  ).trim();
}

export function resolveLegacyModel(product: AeratorSpecLike | null | undefined): string {
  if (!product) return '';
  const specs = product.specifications || {};
  return String(product.legacyModel || specs.legacy_model || specs.legacyModel || '').trim();
}

export function resolveHpCategory(product: AeratorSpecLike | null | undefined): HpCategoryCode | undefined {
  if (!product) return undefined;
  const specs = product.specifications || {};
  const raw = String(
    product.hpCategory ||
      specs.hp_category ||
      specs['HP Category'] ||
      specs.hpCategory ||
      ''
  ).trim();
  const slug = normalizeHpSlug(raw);
  if (slug) return HP_CATEGORY_META[slug].code;

  // Fallback parse from name if explicitly contains 2HP / 4HP / 6HP / 8HP / 10HP Aerator
  const nameMatch = (product.name || '').match(/\b(2|4|6|8|10)\s*HP\b/i);
  if (nameMatch) {
    const matchedSlug = normalizeHpSlug(`${nameMatch[1]}hp`);
    if (matchedSlug) return HP_CATEGORY_META[matchedSlug].code;
  }
  return undefined;
}

export function formatHpCategoryLabel(hp?: string | null): string {
  const slug = normalizeHpSlug(hp);
  if (!slug) return '';
  return HP_CATEGORY_META[slug].paddleLabel;
}

export const formatPaddleCategoryLabel = formatHpCategoryLabel;

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function formatAeratorCardTitle(
  name: string,
  modelNumber?: string | null,
  oldModel?: string | null
): string {
  let cleaned = name || '';
  const candidates = new Set<string>();

  for (const raw of [modelNumber, oldModel]) {
    if (!raw) continue;
    const trimmed = raw.trim();
    if (!trimmed) continue;
    candidates.add(trimmed);
    const stripped = trimmed.replace(/^(?:AQL|SB)\s*-\s*/i, '').trim();
    if (stripped) candidates.add(stripped);
  }

  cleaned = cleaned.replace(/\s*\(\s*(?:AQL|SB)\s*-\s*[^)]*\)/gi, '');

  for (const candidate of candidates) {
    const escaped = escapeRegExp(candidate).replace(/\\\s+/g, '\\s+');
    cleaned = cleaned.replace(new RegExp(`\\s*\\(\\s*${escaped}\\s*\\)`, 'gi'), '');
    cleaned = cleaned.replace(new RegExp(`\\s*[-–—:|]?\\s*\\b${escaped}\\b`, 'gi'), '');
  }

  return cleaned
    .replace(/\(\s*\)/g, '')
    .replace(/\s+\|/g, ' |')
    .replace(/\|\s*\|/g, '|')
    .replace(/\s*[-–—:|]\s*$/, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export function resolvePhase(product: AeratorSpecLike | null | undefined): AeratorPhase | undefined {
  if (!product) return undefined;
  const specs = product.specifications || {};
  const model = resolveModelNumber(product).toUpperCase();
  if (model && (SINGLE_PHASE_MODELS.has(model) || model.endsWith('- SP') || model.endsWith('-SP'))) {
    return 'Single Phase';
  }
  const raw = String(
    product.phase ||
      specs.phase ||
      specs['Motor Phase'] ||
      specs.Phase ||
      ''
  )
    .toLowerCase()
    .trim();

  if (raw.includes('single') || raw === '1' || raw.includes('1 phase') || raw.includes('1ph')) {
    return 'Single Phase';
  }
  if (raw.includes('three') || raw === '3' || raw.includes('3 phase') || raw.includes('3ph')) {
    return 'Three Phase';
  }
  return undefined;
}

function normalizeSearchToken(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]/g, '');
}

export function matchesProductSearch(product: AeratorSpecLike, rawQuery: string): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;

  const qCompact = normalizeSearchToken(q);
  const model = resolveModelNumber(product);
  const legacyModel = resolveLegacyModel(product);
  const hp = resolveHpCategory(product) || '';
  const hpLabel = formatHpCategoryLabel(hp);
  const phase = resolvePhase(product) || '';
  const specs = product.specifications || {};

  const haystackParts = [
    product.name || '',
    product.brand || '',
    product.category || '',
    model,
    legacyModel,
    hp,
    hpLabel,
    phase,
    String(specs['Model number'] || ''),
    String(specs.legacy_model || ''),
    String(specs['Motor Power'] || ''),
    String(specs['Gear Box Type'] || ''),
  ];

  const haystackRaw = haystackParts.join(' ').toLowerCase();
  if (haystackRaw.includes(q)) return true;

  if (qCompact.length >= 2) {
    const haystackCompact = normalizeSearchToken(haystackRaw);
    if (haystackCompact.includes(qCompact)) return true;
  }

  return false;
}
