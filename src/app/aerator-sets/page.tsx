import { Suspense } from 'react';
import { aeratorSets } from '@/data/products';
import { getLiveProductsAction } from '@/lib/products-server';
import AeratorSetsClient from './AeratorSetsClient';
import JsonLd from '@/components/seo/JsonLd';
import Faq from '@/components/seo/Faq';
import { categoryJsonLd } from '@/lib/schema';
import type { Metadata } from 'next';

// Dynamic render so the client grid (useSearchParams) is server-rendered,
// putting products + links + prices in the initial HTML for non-JS crawlers.
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
    title: 'Aerators — SEA BOSS & AQUA LION (2, 4, 6 & 8 Paddle)',
    description: 'Complete aquaculture aerators for shrimp & fish farms — SEA BOSS and AQUA LION 2 Paddle, 4 Paddle, 6 Paddle and 8 Paddle models in Three Phase and Single Phase. Buy online in India.',
    alternates: { canonical: '/aerator-sets' },
};

// Server Component
export default async function AeratorSetsPage() {
    // Fetch live data on the server
    const products = await getLiveProductsAction(aeratorSets);

    return (
        <>
            <h1 className="sr-only">Aquaculture Aerators — SEA BOSS &amp; AQUA LION</h1>
            <JsonLd data={categoryJsonLd(products, { categoryTitle: 'Aerators', categoryHref: '/aerator-sets' })} />
            <Suspense fallback={<div className="min-h-screen bg-[#FBFBFB]" />}>
                <AeratorSetsClient initialProducts={products} />
            </Suspense>
            <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                <div className="rounded-3xl border border-[#E3E8F0] bg-white p-6 sm:p-8">
                    <h2 className="text-lg sm:text-xl font-extrabold text-[#0B1A33] font-poppins mb-3">
                        About our aerator range
                    </h2>
                    <p className="text-sm sm:text-base text-[#5B6880] leading-relaxed max-w-3xl">
                        Every aerator unit arrives complete — motor, gearbox, floats, frame and impellers
                        ready for the pond. Karthik Traders supplies AQUA LION and SEA BOSS across 2 Paddle,
                        4 Paddle, 6 Paddle and 8 Paddle categories in Three Phase and
                        Single Phase models, with SS 202 or SS 304 frames chosen for corrosion resistance in
                        brackish water. Sets ship with a GST invoice and warranty from our Nellore stock, with
                        delivery across coastal Andhra Pradesh, Telangana, Tamil Nadu and Odisha.
                    </p>
                </div>
            </section>
            <Faq
                items={[
                    {
                        q: 'What comes in a complete aerator set?',
                        a: 'A complete set includes the motor, gearbox, floats, frame and impeller fans — ready for pond deployment without sourcing parts separately.',
                    },
                    {
                        q: 'SS 202 or SS 304 frame — which should I choose?',
                        a: 'SS 304 stainless steel resists corrosion better and is the safer choice for brackish or coastal water where frames rust faster. SS 202 costs less and suits lower-salinity ponds.',
                    },
                    {
                        q: 'Which paddle categories and phases are available?',
                        a: 'SEA BOSS and AQUA LION aerators are available across 2 Paddle, 4 Paddle, 6 Paddle and 8 Paddle categories. Selected 4 Paddle models (SB - PR 14 B - SP and AQL - PR 14 BX - SP) are available in Single Phase, and all other models are Three Phase.',
                    },
                    {
                        q: 'Do aerators come with a warranty and invoice?',
                        a: 'Yes. Every set ships with a manufacturer warranty and a GST invoice, with delivery across Andhra Pradesh, Telangana, Tamil Nadu and Odisha.',
                    },
                ]}
            />
        </>
    );
}
