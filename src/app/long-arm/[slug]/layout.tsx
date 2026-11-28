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
  if (!product) return { title: 'Long Arm Aerator Not Found' };
  return {
    title: product.name,
    description:
      product.description ||
      `Buy ${product.name} from Karthik Traders — long arm paddle wheel aerator for deep ponds with warranty and delivery across India.`,
    alternates: { canonical: `/long-arm/${slug}` },
  };
}

export default async function LongArmSlugLayout({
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
            categoryTitle: 'Long Arm',
            categoryHref: '/long-arm',
          })}
        />
      )}
      {children}
    </>
  );
}
