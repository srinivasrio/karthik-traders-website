import type { Metadata } from 'next';
import { getProductBySlug } from '@/data/products';
import JsonLd from '@/components/seo/JsonLd';
import { productJsonLd } from '@/lib/schema';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: 'Aerator Set Not Found' };
  return {
    title: product.name,
    description:
      product.description ||
      `Buy ${product.name} from Karthik Traders — complete paddle wheel aerator set for shrimp & fish farms with warranty and delivery across India.`,
    alternates: { canonical: `/aerator-sets/${slug}` },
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
  const product = getProductBySlug(slug);
  return (
    <>
      {product && (
        <JsonLd
          data={productJsonLd(product, {
            categoryTitle: 'Aerator Sets',
            categoryHref: '/aerator-sets',
          })}
        />
      )}
      {children}
    </>
  );
}
