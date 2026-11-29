import { MetadataRoute } from 'next'
import {
    motors,
    allGearboxes,
    aeratorSets,
    longArmProducts,
    allSpares,
} from '@/data/products'

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://karthiktraders.in'

    // Static, indexable routes (login/cart/etc. are noindex — kept out).
    const staticRoutes: MetadataRoute.Sitemap = [
        '',
        '/about-us',
        '/contact',
        '/products',
        '/aerator-sets',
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

    const productRoutes: MetadataRoute.Sitemap = [
        ...[...motors, ...allGearboxes].map(productRoute('/products')),
        ...aeratorSets.map(productRoute('/aerator-sets')),
        ...longArmProducts.map(productRoute('/long-arm')),
        ...allSpares.map(productRoute('/spares')),
    ]

    // lastModified intentionally omitted: a real per-page modified date isn't
    // tracked, and an identical build timestamp on every URL is a weak signal.
    return [...staticRoutes, ...productRoutes]
}
