import { motors, allGearboxes } from '@/data/products';
import { getLiveProductsAction } from '@/lib/products-server';
import ProductsClient from './ProductsClient';
import JsonLd from '@/components/seo/JsonLd';
import { categoryJsonLd } from '@/lib/schema';
import type { Metadata } from 'next';

// Dynamic render so the client grid (which calls useSearchParams) is
// server-rendered instead of bailing to a client-only "Loading" shell.
// This puts the full product list + links + prices in the initial HTML
// for crawlers and AI bots that don't execute JS.
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
    title: 'Aerator Motors & Gearboxes',
    description: 'Shop paddle wheel aerator motors and gearboxes for shrimp & fish farms. Aqualion and Sea Boss aquaculture equipment with warranty and fast delivery across India.',
    alternates: { canonical: '/products' },
};

export default async function ProductsPage() {
    const initialStaticProducts = [...motors, ...allGearboxes];
    // Fetch live data on the server
    const products = await getLiveProductsAction(initialStaticProducts);

    return (
        <>
            {/* Server-rendered H1 so it is present in initial HTML for crawlers */}
            <h1 className="sr-only">Aerator Motors &amp; Gearboxes</h1>
            <JsonLd data={categoryJsonLd(products, { categoryTitle: 'Motors & Gearboxes', categoryHref: '/products' })} />
            {/* No Suspense: the page is force-dynamic so the grid is in the SSR HTML.
                A Suspense boundary here made the client briefly swap in the loading
                fallback during hydration (useSearchParams suspends), collapsing the
                layout and causing CLS. */}
            <ProductsClient initialProducts={products} />
            <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                <div className="rounded-3xl border border-[#E3E8F0] bg-white p-6 sm:p-8">
                    <h2 className="text-lg sm:text-xl font-extrabold text-[#0B1A33] font-poppins mb-3">
                        About aerator motors &amp; gearboxes
                    </h2>
                    <p className="text-sm sm:text-base text-[#5B6880] leading-relaxed max-w-3xl">
                        Aerator motors and gearboxes are the drive units behind paddle wheel aerators on
                        shrimp and fish farms. Karthik Traders stocks Aqualion (premium) and Sea Boss (value)
                        motors in copper-wound, IP55-rated builds, paired with worm (A2) and bevel (A3)
                        gearboxes. Choose by horsepower (HP) and gearbox ratio to match your pond size and
                        paddle count. Every unit is sold with a GST invoice and warranty, stocked in Nellore
                        and delivered across Andhra Pradesh, Telangana, Tamil Nadu and Odisha.
                    </p>
                </div>
            </section>
        </>
    );
}
