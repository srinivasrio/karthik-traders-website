import type { Metadata } from 'next';
import { getLiveProductBySlug } from '@/lib/products-server';
import { resolveCanonicalAeratorSlug } from '@/lib/aerator-catalog';
import JsonLd from '@/components/seo/JsonLd';
import { productJsonLd } from '@/lib/schema';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const canonicalSlug = resolveCanonicalAeratorSlug(slug);
  const product = await getLiveProductBySlug(canonicalSlug);
  if (!product) return { title: 'Aerator Not Found' };
  return {
    title: product.name,
    description:
      product.description ||
      `Buy ${product.name} from Karthik Traders — aquaculture aerator for shrimp & fish farms with warranty and delivery across India.`,
    alternates: { canonical: `/aerator-sets/${product.slug}` },
  };
}

export default async function AeratorSetSlugLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const canonicalSlug = resolveCanonicalAeratorSlug(slug);
  const product = await getLiveProductBySlug(canonicalSlug);
  return (
    <>
      {product && (
        <JsonLd
          data={productJsonLd(product, {
            categoryTitle: 'Aerators',
            categoryHref: '/aerator-sets',
          })}
        />
      )}
      {children}
    </>
  );
}
