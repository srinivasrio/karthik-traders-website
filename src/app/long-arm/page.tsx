import { Suspense } from 'react';
import SimpleLoadingScreen from '@/components/ui/SimpleLoadingScreen';
import { longArmProducts } from '@/data/products';
import { getLiveProductsAction } from '@/lib/products-server';
import LongArmClient from './LongArmClient';
import JsonLd from '@/components/seo/JsonLd';
import { categoryJsonLd } from '@/lib/schema';
import type { Metadata } from 'next';

// Dynamic render so the client grid (useSearchParams) is server-rendered,
// putting products + links + prices in the initial HTML for non-JS crawlers.
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
    title: 'Long Arm Aerators',
    description: 'Long arm paddle wheel aerators for deep ponds and large aquaculture farms. Durable Aqualion and Sea Boss long arm models with warranty and delivery across India.',
    alternates: { canonical: '/long-arm' },
};

export default async function LongArmPage() {
    // Fetch live data on the server
    const products = await getLiveProductsAction(longArmProducts);

    return (
        <>
            <h1 className="sr-only">Long Arm Aerators</h1>
            <JsonLd data={categoryJsonLd(products, { categoryTitle: 'Long Arm', categoryHref: '/long-arm' })} />
            <Suspense fallback={<SimpleLoadingScreen />}>
                <LongArmClient initialProducts={products} />
            </Suspense>
            <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                <div className="rounded-3xl border border-[#E3E8F0] bg-white p-6 sm:p-8">
                    <h2 className="text-lg sm:text-xl font-extrabold text-[#0B1A33] font-poppins mb-3">
                        About long arm aerators
                    </h2>
                    <p className="text-sm sm:text-base text-[#5B6880] leading-relaxed max-w-3xl">
                        Long arm aerators extend the paddle wheel reach for deeper ponds and channels, driving
                        circulation where a standard set cannot. Karthik Traders stocks long-arm gearboxes and
                        their replacement parts — fans, floats, bushes and stands — for Aqualion and Sea Boss
                        units. Genuine components are held in Nellore and delivered across Andhra Pradesh,
                        Telangana, Tamil Nadu and Odisha, with GST invoice and warranty.
                    </p>
                </div>
            </section>
        </>
    );
}
