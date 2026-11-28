import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Bulk & Wholesale Orders',
  description: 'Get wholesale pricing on paddle wheel aerators, motors and spares. Bulk order discounts for shrimp & fish farm distributors across India.',
  alternates: { canonical: '/bulk-orders' },
};

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Server-rendered H1 so it is in the initial HTML for crawlers (the page body is client-rendered). */}
      <h1 className="sr-only">Bulk &amp; Wholesale Aquaculture Orders</h1>
      {children}
    </>
  );
}
