import Link from 'next/link';
import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import { SITE_URL } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Aquaculture Buying Guides',
  description:
    'Practical buying and sizing guides for shrimp and fish farmers — paddle wheel aerators, motors, gearboxes and pond equipment. From Karthik Traders, Nellore.',
  alternates: { canonical: '/guides' },
};

const guides = [
  {
    href: '/guides/paddle-wheel-aerator-sizing',
    title: 'How to size a paddle wheel aerator for your pond',
    blurb:
      'HP per acre and HP per tonne of biomass, a worked example, and where to place aerators for a clean circular current.',
    tag: 'Aerators',
  },
  {
    href: '/guides/worm-vs-bevel-gearbox',
    title: 'Worm vs bevel gearbox — which for your aerator',
    blurb:
      'Efficiency, heat, running cost and lifespan compared for continuous pond duty — and when each type is the right buy.',
    tag: 'Gearboxes',
  },
  {
    href: '/guides/ss-202-vs-ss-304-aerator-frames',
    title: 'SS 202 vs SS 304 aerator frames',
    blurb:
      'How the two stainless grades differ on nickel, cost and rust — and which one survives brackish, coastal pond water.',
    tag: 'Frames',
  },
];

const breadcrumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
    { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/guides` },
  ],
};

export default function GuidesPage() {
  return (
    <div className="min-h-screen bg-[#FBFBFB] text-[#0B1A33] pb-24">
      <JsonLd data={breadcrumbLd} />

      <section className="bg-[#FBFBFB] pt-8 md:pt-14 pb-8">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-3">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#5B6880]">
            <Link href="/" className="hover:text-[#0B1A33]">Home</Link>
            <span>/</span>
            <span className="text-[#0B1A33] font-bold">Guides</span>
          </nav>
          <span className="text-xs font-extrabold tracking-widest text-[#4338CA] uppercase">Buying Guides</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-poppins text-[#0B1A33] leading-tight">
            Aquaculture buying guides
          </h1>
          <p className="text-base sm:text-lg text-[#3D4A63] font-medium max-w-2xl leading-relaxed mt-1">
            Straight, practical advice for shrimp and fish farmers — sizing, choosing and maintaining pond equipment.
          </p>
        </div>
      </section>

      <main className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {guides.map((g) => (
            <Link
              key={g.href}
              href={g.href}
              className="group p-6 rounded-3xl bg-white border border-[#E3E8F0] shadow-2xs flex flex-col gap-3 hover:border-[#4338CA] transition-colors"
            >
              <span className="text-xs font-extrabold tracking-wide text-[#4338CA] uppercase">{g.tag}</span>
              <h2 className="text-lg sm:text-xl font-extrabold text-[#0B1A33] font-poppins leading-snug">{g.title}</h2>
              <p className="text-sm text-[#5B6880] leading-relaxed">{g.blurb}</p>
              <span className="mt-auto text-sm font-bold text-[#4338CA] inline-flex items-center gap-1">
                Read the guide →
              </span>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
