import { MetadataRoute } from 'next'
import {
    motors,
    allGearboxes,
    aeratorSets,
    longArmProducts,
    allSpares,
} from '@/data/products'
import { getLiveProductsAction } from '@/lib/products-server'
import { AERATOR_BRAND_META, AeratorBrandSlug } from '@/lib/aerator-catalog'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = 'https://karthiktraders.in'

    const liveAerators = await getLiveProductsAction(aeratorSets);

    // Brand and HP category routes (Hierarchy: Aerators -> Brand -> HP Category)
    const brandHpRoutes: string[] = [];
    (['seaboss', 'aqualion'] as AeratorBrandSlug[]).forEach((brandSlug) => {
        brandHpRoutes.push(`/aerators/${brandSlug}`);
        AERATOR_BRAND_META[brandSlug].hpCategories.forEach((hpSlug) => {
            brandHpRoutes.push(`/aerators/${brandSlug}/${hpSlug}`);
        });
    });

    // Static, indexable routes (login/cart/etc. are noindex — kept out).
    const staticRoutes: MetadataRoute.Sitemap = [
        '',
        '/about-us',
        '/contact',
        '/products',
        '/aerators',
        '/aerator-sets',
        ...brandHpRoutes,
        '/long-arm',
        '/spares',
        '/compare',
        '/bulk-orders',
        '/guides',
        '/guides/paddle-wheel-aerator-sizing',
        '/guides/worm-vs-bevel-gearbox',
        '/guides/ss-202-vs-ss-304-aerator-frames',
        '/privacy-policy',
        '/terms-conditions',
        '/refund-policy',
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        priority: route === '' ? 1 : 0.8,
    }))

    // Product detail pages, each under the base path its listing links to,
    // so the sitemap URL matches the page's own canonical.
    const productRoute = (base: string) => (p: { slug: string }) => ({
        url: `${baseUrl}${base}/${p.slug}`,
        priority: 0.7,
    })

    const activeAerators = liveAerators.filter((p) => p.isActive !== false);

    const productRoutes: MetadataRoute.Sitemap = [
        ...[...motors, ...allGearboxes].map(productRoute('/products')),
        ...activeAerators.map(productRoute('/aerator-sets')),
        ...longArmProducts.map(productRoute('/long-arm')),
        ...allSpares.map(productRoute('/spares')),
    ]

    return [...staticRoutes, ...productRoutes]
}
