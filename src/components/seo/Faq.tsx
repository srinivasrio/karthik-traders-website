// Visible Q&A section. Native <details> so answers are in the SSR HTML
// (crawler- and AI-readable) and collapsible without client JS.
// No FAQPage schema on purpose: Google retired FAQ rich results in May 2026,
// so this is for users + AI-answer citation, not a SERP badge.
export interface FaqItem {
  q: string;
  a: string;
}

export default function Faq({
  items,
  heading = 'Frequently asked questions',
}: {
  items: FaqItem[];
  heading?: string;
}) {
  return (
    <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pb-16">
      <h2 className="text-lg sm:text-xl font-extrabold text-[#0B1A33] font-poppins mb-4">
        {heading}
      </h2>
      <div className="space-y-3">
        {items.map((it, i) => (
          <details
            key={i}
            className="group rounded-2xl border border-[#E3E8F0] bg-white p-4 sm:p-5"
          >
            <summary className="flex cursor-pointer items-center justify-between gap-3 list-none font-bold text-[#0B1A33] text-sm sm:text-base marker:hidden [&::-webkit-details-marker]:hidden">
              <span>{it.q}</span>
              <span className="shrink-0 text-[#1450C8] text-xl leading-none transition-transform duration-200 group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 text-sm sm:text-base text-[#5B6880] leading-relaxed">
              {it.a}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
