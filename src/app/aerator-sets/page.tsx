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
    title: 'Paddle Wheel Aerator Sets',
    description: 'Complete paddle wheel aerator sets for shrimp & fish farms — Aqualion premium and Sea Boss budget models with floats, frames and impellers. Buy online in India.',
    alternates: { canonical: '/aerator-sets' },
};

// Server Component
export default async function AeratorSetsPage() {
    // Fetch live data on the server
    const products = await getLiveProductsAction(aeratorSets);

    return (
        <>
            <h1 className="sr-only">Paddle Wheel Aerator Sets</h1>
            <JsonLd data={categoryJsonLd(products, { categoryTitle: 'Aerator Sets', categoryHref: '/aerator-sets' })} />
            {/* No Suspense: force-dynamic SSRs the grid; a boundary here flashed the
                loading fallback during hydration and caused CLS. */}
            <AeratorSetsClient initialProducts={products} />
            <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                <div className="rounded-3xl border border-[#E3E8F0] bg-white p-6 sm:p-8">
                    <h2 className="text-lg sm:text-xl font-extrabold text-[#0B1A33] font-poppins mb-3">
                        About paddle wheel aerator sets
                    </h2>
                    <p className="text-sm sm:text-base text-[#5B6880] leading-relaxed max-w-3xl">
                        A paddle wheel aerator set arrives complete — motor, gearbox, floats, frame and paddle
                        wheels assembled and ready for the pond. Karthik Traders supplies Aqualion premium and
                        Sea Boss value sets, commonly in 2 HP four-paddle configurations, with SS 202 or SS 304
                        frames chosen for corrosion resistance in brackish water. Sets ship with a GST invoice
                        and warranty from our Nellore stock, with delivery across coastal Andhra Pradesh,
                        Telangana, Tamil Nadu and Odisha.
                    </p>
                </div>
            </section>
            <Faq
                items={[
                    {
                        q: 'What comes in a paddle wheel aerator set?',
                        a: 'A complete set includes the motor, gearbox, floats, frame and paddle wheels — assembled and ready to drop into the pond. You do not need to source the parts separately.',
                    },
                    {
                        q: 'SS 202 or SS 304 frame — which should I choose?',
                        a: 'SS 304 stainless steel resists corrosion better and is the safer choice for brackish or coastal water where frames rust faster. SS 202 costs less and suits lower-salinity ponds.',
                    },
                    {
                        q: 'What size aerator set does my farm need?',
                        a: 'A 2 HP four-paddle set is the most common choice for a typical shrimp pond, but the right size depends on pond area, depth and stocking. Send us your pond details and we will match the set.',
                    },
                    {
                        q: 'Do aerator sets come with a warranty and invoice?',
                        a: 'Yes. Every set ships with a manufacturer warranty and a GST invoice, with delivery across Andhra Pradesh, Telangana, Tamil Nadu and Odisha.',
                    },
                ]}
            />
        </>
    );
}
