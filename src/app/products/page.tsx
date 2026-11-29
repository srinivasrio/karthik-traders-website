import { motors, allGearboxes } from '@/data/products';
import { getLiveProductsAction } from '@/lib/products-server';
import ProductsClient from './ProductsClient';
import JsonLd from '@/components/seo/JsonLd';
import Faq from '@/components/seo/Faq';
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
            <Faq
                items={[
                    {
                        q: 'What HP motor do I need for my pond?',
                        a: 'It depends on pond size, depth and stocking density. A 2 HP paddle wheel unit is a common choice for around a 1-acre shrimp pond, but call us with your pond details and we will recommend the right horsepower and paddle count.',
                    },
                    {
                        q: 'Aqualion or Sea Boss — which motor should I buy?',
                        a: 'Both are copper-wound and IP55-rated. Aqualion is the premium range built for longevity and heavy use; Sea Boss is the value range that still performs well. Pick Aqualion for maximum durability, Sea Boss for best price.',
                    },
                    {
                        q: 'What is the difference between a worm (A2) and a bevel (A3) gearbox?',
                        a: 'A worm gearbox (A2) is simpler and lower cost, suited to lighter duty. A bevel gearbox (A3) runs more efficiently and handles higher torque and continuous heavy loads, so it lasts longer on demanding farms.',
                    },
                    {
                        q: 'Can these motors run continuously, 24 hours a day?',
                        a: 'Yes. The motors are rated for S1 continuous duty with IP55 protection against dust and water, so they are built to run around the clock in pond conditions.',
                    },
                    {
                        q: 'Do the motors and gearboxes come with a warranty?',
                        a: 'Yes, they are sold with a manufacturer warranty and a GST invoice. Warranty terms are printed on the invoice; contact us if you need a replacement or service.',
                    },
                ]}
            />
        </>
    );
}
