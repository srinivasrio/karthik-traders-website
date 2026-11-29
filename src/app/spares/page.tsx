import { allSpares } from '@/data/products';
import { getLiveProductsAction } from '@/lib/products-server';
import SparesClient from './SparesClient';
import JsonLd from '@/components/seo/JsonLd';
import Faq from '@/components/seo/Faq';
import { categoryJsonLd } from '@/lib/schema';
import type { Metadata } from 'next';

// Dynamic render so the client grid (useSearchParams) is server-rendered,
// putting products + links + prices in the initial HTML for non-JS crawlers.
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
    title: 'Aerator Spare Parts',
    description: 'Genuine spare parts for paddle wheel aerators — impellers, floats, frames, gearboxes and motors. Aqualion and Sea Boss spares shipped across India.',
    alternates: { canonical: '/spares' },
};

export default async function SparesPage() {
    // Fetch live data on the server
    const products = await getLiveProductsAction(allSpares);

    return (
        <>
            <h1 className="sr-only">Aerator Spare Parts</h1>
            <JsonLd data={categoryJsonLd(products, { categoryTitle: 'Spares', categoryHref: '/spares' })} />
            {/* No Suspense: force-dynamic SSRs the grid; a boundary here flashed the
                loading fallback during hydration and caused CLS. */}
            <SparesClient initialProducts={products} />
            <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                <div className="rounded-3xl border border-[#E3E8F0] bg-white p-6 sm:p-8">
                    <h2 className="text-lg sm:text-xl font-extrabold text-[#0B1A33] font-poppins mb-3">
                        About aerator spare parts
                    </h2>
                    <p className="text-sm sm:text-base text-[#5B6880] leading-relaxed max-w-3xl">
                        Keep aerators running through the crop cycle with genuine spare parts — motor covers,
                        HDPE floats, fan mouldings, frames, rods and kit boxes for Aqualion and Sea Boss paddle
                        wheel aerators. Replacing worn parts restores aeration and protects the motor and
                        gearbox. Spares are stocked in Nellore and dispatched across Andhra Pradesh, Telangana,
                        Tamil Nadu and Odisha, with GST invoice and warranty where applicable.
                    </p>
                </div>
            </section>
            <Faq
                items={[
                    {
                        q: 'What aerator spare parts do you stock?',
                        a: 'We carry motor covers, HDPE floats, fan mouldings, frames, rods and kit boxes for paddle wheel aerators, ready to ship from Nellore.',
                    },
                    {
                        q: 'Do your spares fit both Aqualion and Sea Boss aerators?',
                        a: 'We stock parts for both Aqualion and Sea Boss units. Tell us your model and the part you need when ordering so we can confirm the correct fit.',
                    },
                    {
                        q: 'How often should aerator spares be replaced?',
                        a: 'Replace worn floats, fans and bushes as soon as aeration drops or parts show damage. Timely replacement protects the motor and gearbox and keeps oxygen levels steady through the crop.',
                    },
                ]}
            />
        </>
    );
}
