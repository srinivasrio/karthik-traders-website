import type { Metadata } from "next";
import { Inter } from "next/font/google";
import type { Viewport } from "next";
import "./globals.css";
import LayoutWrapper from "@/components/layout/LayoutWrapper";
import { AuthProvider } from "@/context/AuthContext";
import { LoyaltyProvider } from "@/context/LoyaltyContext";
import { CartProvider } from "@/context/CartContext";

import ScrollToTop from "@/components/ui/ScrollToTop";
import SmartImagePreloader from "@/components/ui/SmartImagePreloader";
import ReferralTracker from "@/components/referral/ReferralTracker";
import JsonLd from "@/components/seo/JsonLd";
import MetaPixel from "@/components/seo/MetaPixel";
import { businessJsonLd } from "@/lib/schema";
import { Suspense } from "react";

const inter = Inter({
  subsets: ["latin"],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://karthiktraders.in'),
  title: {
    default: "Karthik Traders | Premium Aquaculture Equipment - Aqualion & Sea Boss",
    template: "%s | Karthik Traders",
  },
  description: "India's trusted supplier of paddle wheel aerators, motors, gearboxes, and spares for shrimp & fish farms. Shop Aqualion premium and Sea Boss budget-friendly aquaculture equipment.",
  keywords: "paddle wheel aerator, aquaculture equipment, shrimp farming, fish farming, aerator motor, gearbox, HDPE float, India",
  authors: [{ name: "Karthik Traders" }],
  creator: "Karthik Traders",
  publisher: "Karthik Traders",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  // Home canonical. Every other indexable page sets its own canonical, which
  // overrides this default; noindex pages don't matter.
  alternates: { canonical: '/' },
  // No title/description here on purpose: Next falls back og:title -> the page's
  // own title (with the "%s | Karthik Traders" template) and og:description ->
  // the page description, so each page gets a unique OG card instead of one
  // shared homepage card. og:image comes from app/opengraph-image.jpg.
  openGraph: {
    siteName: "Karthik Traders",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: '/favicon-v7.png',
    apple: '/favicon-v7.png',
  },
  // Google Search Console ownership verification (URL-prefix property).
  verification: {
    google: 'ourdRG4Re61ADfIkoXPSiq8DXVlDp3g8ZsnCc9ydu90',
  },
  other: {
    'facebook-domain-verification': '81kx70ibg7em87ulkf2cogqdueh3r0',
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Pinch-zoom left enabled (no maximumScale / userScalable:false) — blocking it
  // fails accessibility (WCAG 1.4.4).
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Preconnect to Google Maps domains for instant map rendering */}
        <link rel="preconnect" href="https://maps.google.com" />
        <link rel="preconnect" href="https://maps.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://maps.google.com" />
        <link rel="dns-prefetch" href="https://maps.gstatic.com" />
        {/* ponytail: dropped the raw-PNG <link preload> of logo-emblem + hero-aerator-card.
            Neither is the LCP (the hero is <Image priority> on hero-pond-*.jpg, which emits
            its own correct /_next/image preload). These preloaded unoptimized PNGs that no
            optimized request ever used — wasted bytes ahead of the real LCP. */}
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=JetBrains+Mono:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&family=Poppins:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased min-h-screen bg-[#FBFBFB] text-[#0B1A33]" style={{ fontFamily: 'Manrope, system-ui, sans-serif' }} suppressHydrationWarning>
        <JsonLd data={businessJsonLd} />
        <Suspense fallback={null}>
          <MetaPixel />
        </Suspense>
        <AuthProvider>
          <LoyaltyProvider>
            <CartProvider>
              <Suspense fallback={null}>
                <ReferralTracker />
              </Suspense>
              <ScrollToTop />
              <SmartImagePreloader />
              <LayoutWrapper>
                {children}
              </LayoutWrapper>
            </CartProvider>
          </LoyaltyProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
