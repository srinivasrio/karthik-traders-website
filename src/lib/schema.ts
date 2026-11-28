// Schema.org JSON-LD builders. Single source of NAP = CONTACT_INFO (src/data/kt-ui.ts).
import { CONTACT_INFO } from '@/data/kt-ui';
import type { Product } from '@/data/products';

export const SITE_URL = 'https://karthiktraders.in';
const BUSINESS_ID = `${SITE_URL}/#business`;

const abs = (path: string) =>
  encodeURI(
    path.startsWith('http')
      ? path
      : `${SITE_URL}${path.startsWith('/') ? '' : '/'}${path}`,
  );

// Strip HTML tags + collapse whitespace — Product.description wants plain text.
const plain = (s: string) =>
  s.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();

const stripTel = (tel: string) => tel.replace('tel:', '');

// ── Sitewide: LocalBusiness + Organization + WebSite ────────────────────────
export const businessJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['LocalBusiness', 'Store'],
      '@id': BUSINESS_ID,
      name: 'Karthik Traders',
      url: `${SITE_URL}/`,
      description:
        'Aquaculture equipment dealer in Nellore, Andhra Pradesh — paddle wheel aerator sets, motors, gearboxes and spares for shrimp & fish farms. Brands: Aqualion & Sea Boss.',
      image: abs('/assets/logo-emblem.png'),
      logo: abs('/assets/logo-emblem.png'),
      email: CONTACT_INFO.email,
      telephone: stripTel(CONTACT_INFO.sales.tel),
      priceRange: '₹₹',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Opp. Madhura Sweets Line, Near MRF Tyres Line, Subedar Pet',
        addressLocality: 'Nellore',
        addressRegion: 'Andhra Pradesh',
        postalCode: '524001',
        addressCountry: 'IN',
      },
      areaServed: ['Andhra Pradesh', 'Telangana', 'Tamil Nadu', 'Odisha'],
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '08:00',
          closes: '20:00',
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: 'Sunday',
          opens: '08:00',
          closes: '14:00',
        },
      ],
      hasMap: CONTACT_INFO.mapsUrl,
      sameAs: [CONTACT_INFO.facebook, CONTACT_INFO.instagram],
      contactPoint: [
        {
          '@type': 'ContactPoint',
          contactType: 'sales',
          telephone: stripTel(CONTACT_INFO.sales.tel),
          areaServed: 'IN',
          availableLanguage: ['en', 'te', 'hi'],
        },
        {
          '@type': 'ContactPoint',
          contactType: 'technical support',
          telephone: stripTel(CONTACT_INFO.support.tel),
          areaServed: 'IN',
        },
      ],
    },
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Karthik Traders',
      url: `${SITE_URL}/`,
      logo: abs('/assets/logo-emblem.png'),
      sameAs: [CONTACT_INFO.facebook, CONTACT_INFO.instagram],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: 'Karthik Traders',
      publisher: { '@id': BUSINESS_ID },
    },
  ],
};

// ── Per product: Product + Offer + BreadcrumbList ───────────────────────────
const BRAND_LABEL: Record<string, string> = {
  aqualion: 'Aqualion',
  seaboss: 'Sea Boss',
  'sea boss': 'Sea Boss',
};

function availability(p: Product): string {
  if (p.stockStatus === 'out-of-stock' || p.inStock === false)
    return 'https://schema.org/OutOfStock';
  if (p.stockStatus === 'limited') return 'https://schema.org/LimitedAvailability';
  return 'https://schema.org/InStock';
}

export function productJsonLd(
  product: Product,
  opts: { categoryTitle: string; categoryHref: string },
) {
  const url = `${SITE_URL}${opts.categoryHref}/${product.slug}`;
  const brandLabel = BRAND_LABEL[(product.brand || '').toString().toLowerCase().trim()];
  const img = product.images?.[0];
  const priceValidUntil = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)
    .toISOString()
    .slice(0, 10);

  const productNode: Record<string, unknown> = {
    '@type': 'Product',
    '@id': `${url}#product`,
    name: product.name,
    description: product.description
      ? plain(product.description)
      : `${product.name} — aquaculture equipment from Karthik Traders with warranty and delivery across India.`,
    sku: product.id || product.slug,
    offers: {
      '@type': 'Offer',
      url,
      priceCurrency: 'INR',
      price: String(product.salePrice),
      priceValidUntil,
      itemCondition: 'https://schema.org/NewCondition',
      availability: availability(product),
      seller: { '@id': BUSINESS_ID },
    },
  };
  if (brandLabel) productNode.brand = { '@type': 'Brand', name: brandLabel };
  if (product.model) productNode.mpn = product.model;
  if (img) productNode.image = [abs(img)];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      productNode,
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: opts.categoryTitle,
            item: `${SITE_URL}${opts.categoryHref}`,
          },
          { '@type': 'ListItem', position: 3, name: product.name, item: url },
        ],
      },
    ],
  };
}
