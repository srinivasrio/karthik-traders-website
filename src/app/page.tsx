'use client';

import dynamic from 'next/dynamic';
import HeroSection from '@/components/home/HeroSection';
import CategorySection from '@/components/home/CategorySection';
import LazyMount from '@/components/ui/LazyMount';
import Faq from '@/components/seo/Faq';

// Below-the-fold sections: code-split and mounted only when scrolled near.
// Keeps framer-motion + the large Compare/Brands sections out of the
// initial bundle, speeding up first paint and interactivity.
const BrandsSection = dynamic(() => import('@/components/home/BrandsSection'), { ssr: false });
const WhyUsSection = dynamic(() => import('@/components/home/WhyUsSection'), { ssr: false });
const ComparePromo = dynamic(() => import('@/components/home/ComparePromo'), { ssr: false });
const ReviewsSection = dynamic(() => import('@/components/home/ReviewsSection'), { ssr: false });
const LocationSection = dynamic(() => import('@/components/home/LocationSection'), { ssr: false });
const BulkEnquirySection = dynamic(() => import('@/components/home/BulkEnquirySection'), { ssr: false });

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FBFBFB] text-[#0B1A33] selection:bg-[#C4D9FF]">
      {/* 01. Hero Section with Carousel & Quick Dials */}
      <HeroSection />

      {/* 02. Shop By Category Grid */}
      <CategorySection />

      {/* 03. Our Brands: Aqualion & Sea Boss */}
      <LazyMount><BrandsSection /></LazyMount>

      {/* 04. Why Karthik Traders (4 Animated Pillars) */}
      <LazyMount><WhyUsSection /></LazyMount>

      {/* 05. Compare Models Promo Card */}
      <LazyMount><ComparePromo /></LazyMount>

      {/* 06. Google Customer Reviews */}
      <LazyMount><ReviewsSection /></LazyMount>

      {/* 07. Location & Google Map */}
      <LazyMount><LocationSection /></LazyMount>

      {/* 08. Bulk Orders & Dealer Inquiry Form */}
      <LazyMount><BulkEnquirySection /></LazyMount>

      {/* 09. About / intro prose — crawlable, citable summary of who/what/where */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="rounded-3xl border border-[#E3E8F0] bg-white p-6 sm:p-8">
          <h2 className="text-lg sm:text-xl font-extrabold text-[#0B1A33] font-poppins mb-3">
            About Karthik Traders
          </h2>
          <p className="text-sm sm:text-base text-[#5B6880] leading-relaxed max-w-3xl">
            Karthik Traders is an aquaculture equipment dealer based in Nellore, Andhra Pradesh,
            supplying paddle wheel aerators, aerator motors, gearboxes and spare parts to shrimp and
            fish farmers across coastal South India since 2018. We stock two brands — Aqualion for
            premium builds and Sea Boss for value — in copper-wound, IP55-rated motors, worm (A2) and
            bevel (A3) gearboxes, and complete aerator sets with SS 202 or SS 304 frames. Every order
            ships with a GST invoice and warranty, with delivery across Andhra Pradesh, Telangana,
            Tamil Nadu and Odisha.
          </p>
        </div>
      </section>

      {/* 10. FAQ — citable Q&A for users and AI answer engines */}
      <Faq
        items={[
          {
            q: 'Where is Karthik Traders located?',
            a: 'Karthik Traders is in Subedar Pet, Nellore, Andhra Pradesh. We have supplied aquaculture equipment to shrimp and fish farmers across coastal South India since 2018.',
          },
          {
            q: 'Which aerator brands does Karthik Traders sell?',
            a: 'We stock two brands: Aqualion, the premium range, and Sea Boss, the value range. Both cover paddle wheel aerators, motors, gearboxes and spare parts.',
          },
          {
            q: 'Do you deliver outside Nellore?',
            a: 'Yes. We deliver across Andhra Pradesh, Telangana, Tamil Nadu and Odisha, with a GST invoice on every order.',
          },
          {
            q: 'Do your products come with a warranty?',
            a: 'Yes, products are sold with a manufacturer warranty and a GST invoice. Warranty terms are shown on the invoice.',
          },
          {
            q: 'How do I place a bulk or dealer order?',
            a: 'Call or WhatsApp our sales line, or use the Bulk Orders page to send your requirement. We handle wholesale and dealer pricing for larger quantities.',
          },
        ]}
      />
    </div>
  );
}
