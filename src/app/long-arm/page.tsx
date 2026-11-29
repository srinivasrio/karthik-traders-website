import { longArmProducts } from '@/data/products';
import { getLiveProductsAction } from '@/lib/products-server';
import LongArmClient from './LongArmClient';
import JsonLd from '@/components/seo/JsonLd';
import Faq from '@/components/seo/Faq';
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
            {/* No Suspense: force-dynamic SSRs the grid; a boundary here flashed the
                loading fallback during hydration and caused CLS. */}
            <LongArmClient initialProducts={products} />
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
            <Faq
                items={[
                    {
                        q: 'What is a long arm aerator?',
                        a: 'A long arm aerator has an extended drive arm so the paddle wheel reaches further from the bank. It is used for deeper ponds and wide channels where a standard aerator cannot circulate water effectively.',
                    },
                    {
                        q: 'When should I use a long arm aerator instead of a standard set?',
                        a: 'Choose a long arm unit for deep ponds, long channels or layouts where you need to drive water across a greater span. For regular shallow shrimp ponds a standard paddle wheel set is usually enough.',
                    },
                    {
                        q: 'Do you stock long arm spare parts?',
                        a: 'Yes. We carry long-arm gearboxes and replacement parts including fans, floats, bushes and stands, held in Nellore with delivery across South India.',
                    },
                ]}
            />
        </>
    );
}
