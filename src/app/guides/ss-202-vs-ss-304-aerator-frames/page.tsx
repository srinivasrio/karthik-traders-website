import Link from 'next/link';
import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import Faq from '@/components/seo/Faq';
import { articleJsonLd } from '@/lib/schema';

const TITLE = 'SS 202 vs SS 304 Aerator Frames — Which Lasts in Your Water';
const DESC =
  'SS 202 or SS 304 stainless steel for your paddle wheel aerator frame? How the two grades differ on nickel, corrosion and cost — and which survives brackish, coastal pond water. From Karthik Traders, Nellore.';

export const metadata: Metadata = {
  title: 'SS 202 vs SS 304 Aerator Frames',
  description: DESC,
  alternates: { canonical: '/guides/ss-202-vs-ss-304-aerator-frames' },
  openGraph: { title: TITLE, description: DESC, type: 'article' },
};

export default function FramesGuide() {
  return (
    <div className="min-h-screen bg-[#FBFBFB] text-[#0B1A33] pb-24">
      <JsonLd
        data={articleJsonLd({
          title: TITLE,
          description: DESC,
          href: '/guides/ss-202-vs-ss-304-aerator-frames',
          datePublished: '2026-11-29',
        })}
      />

      {/* Header */}
      <section className="bg-[#FBFBFB] pt-8 md:pt-14 pb-6">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-3">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#5B6880]">
            <Link href="/" className="hover:text-[#0B1A33]">Home</Link>
            <span>/</span>
            <Link href="/guides" className="hover:text-[#0B1A33]">Guides</Link>
            <span>/</span>
            <span className="text-[#0B1A33] font-bold">SS 202 vs SS 304</span>
          </nav>
          <span className="text-xs font-extrabold tracking-widest text-[#4338CA] uppercase">Buying Guide</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-poppins text-[#0B1A33] leading-tight">
            SS 202 vs SS 304 aerator frames
          </h1>
          <p className="text-base sm:text-lg text-[#3D4A63] font-medium leading-relaxed mt-1">
            The frame holds the whole aerator together in salty, splashing water for years. Here is the real
            difference between SS 202 and SS 304 — and which one actually lasts in your pond.
          </p>
        </div>
      </section>

      <main className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
        {/* Quick answer */}
        <div className="p-6 rounded-3xl bg-[#E8F9FF] border border-[#C4D9FF] flex flex-col gap-2">
          <span className="text-sm font-extrabold uppercase tracking-wide text-[#4338CA]">Quick answer</span>
          <p className="text-sm sm:text-base text-[#0B1A33] leading-relaxed font-medium">
            For <b>brackish or coastal ponds</b>, choose <b>SS 304</b> — it has more nickel and chromium, so it
            resists rust and pitting far better and the frame lasts longer. <b>SS 202</b> is cheaper (manganese
            replaces much of the nickel) and is fine for <b>freshwater or low-salinity</b> ponds on a tight budget,
            but it corrodes faster in salt water. For heavy, high-salinity marine sites, <b>SS 316</b> is the step
            up again. Match the grade to your water salinity, not just the price tag.
          </p>
        </div>

        <article className="flex flex-col gap-7 text-[#3D4A63] leading-relaxed">
          <section className="flex flex-col gap-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1A33] font-poppins">What the grades actually are</h2>
            <p className="text-sm sm:text-base">
              Both are stainless steels, but the recipe differs. <b>SS 304</b> is the classic “18/8” — roughly
              18–20% chromium and 8–10% nickel. The nickel is what gives it good, stable corrosion resistance.
              <b> SS 202</b> keeps the chromium similar (~16–18%) but swaps much of the expensive nickel (down to
              ~4–6%) for <b>manganese</b>. That is why 202 costs less — and why it is a little less resistant to
              rust, especially where salt is involved.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1A33] font-poppins">Side by side</h2>
            <div className="overflow-x-auto rounded-2xl border border-[#E3E8F0]">
              <table className="w-full text-sm sm:text-base border-collapse bg-white">
                <thead>
                  <tr className="bg-[#F2F6FC] text-[#0B1A33]">
                    <th className="text-left font-extrabold p-3 sm:p-4">Factor</th>
                    <th className="text-left font-extrabold p-3 sm:p-4">SS 202</th>
                    <th className="text-left font-extrabold p-3 sm:p-4">SS 304</th>
                  </tr>
                </thead>
                <tbody className="text-[#3D4A63]">
                  {[
                    ['Chromium', '~16–18%', '~18–20%'],
                    ['Nickel', '~4–6% (manganese added)', '~8–10%'],
                    ['Corrosion resistance', 'Fair', 'Better'],
                    ['Brackish / coastal water', 'Rusts & pits faster', 'Holds up far better'],
                    ['Best suited to', 'Freshwater / low-salinity, budget', 'Brackish / coastal, longer life'],
                    ['Upfront cost', 'Lower', 'Higher'],
                  ].map(([f, a, b], i) => (
                    <tr key={i} className="border-t border-[#E3E8F0]">
                      <td className="p-3 sm:p-4 font-semibold text-[#0B1A33]">{f}</td>
                      <td className="p-3 sm:p-4">{a}</td>
                      <td className="p-3 sm:p-4">{b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs sm:text-sm text-[#5B6880]">
              Compositions are typical ranges and vary a little by supplier. Neither grade is truly “marine-proof” —
              for sustained high-salinity exposure, SS 316 (which adds molybdenum) resists chloride pitting best.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1A33] font-poppins">Why salt water is the deciding factor</h2>
            <p className="text-sm sm:text-base">
              Stainless steel protects itself with a thin passive film — but <b>chlorides</b> (the salt in brackish
              and coastal water) attack that film and start tiny <b>pits</b> that grow into rust and weaken the
              frame. The more nickel and chromium a grade has, the better it fights this. That is exactly where
              SS 304 pulls ahead of SS 202. In a <b>coastal shrimp pond</b> with constant brackish spray, an SS 202
              frame can start showing rust and pitting far sooner, while SS 304 keeps its strength for years longer.
              In a <b>low-salinity freshwater fish pond</b>, that gap matters much less — so SS 202 can be a sensible
              saving there.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1A33] font-poppins">Which should you buy?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-white border border-[#E3E8F0] flex flex-col gap-2">
                <h3 className="font-extrabold text-[#0B1A33]">Pick SS 304 if…</h3>
                <ul className="list-disc pl-5 space-y-1 text-sm sm:text-base">
                  <li>Your pond is brackish or coastal (shrimp)</li>
                  <li>You want the frame to last the longest</li>
                  <li>You would rather not replace frames early</li>
                  <li>You are buying a premium set to keep for years</li>
                </ul>
              </div>
              <div className="p-5 rounded-2xl bg-white border border-[#E3E8F0] flex flex-col gap-2">
                <h3 className="font-extrabold text-[#0B1A33]">SS 202 can work if…</h3>
                <ul className="list-disc pl-5 space-y-1 text-sm sm:text-base">
                  <li>Your water is fresh or low-salinity</li>
                  <li>Upfront budget is the main constraint</li>
                  <li>You will rinse and maintain the frame well</li>
                  <li>You accept a shorter frame life for the saving</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1A33] font-poppins">Make any frame last longer</h2>
            <p className="text-sm sm:text-base">
              Whatever grade you choose, a few habits add years: rinse salt and sludge off the frame between crops,
              don’t let bare carbon-steel bolts or fittings touch the stainless (they rust and stain it), fix paint
              or coating nicks promptly, and store aerators dry in the off-season. Small rust spots cleaned early
              never become structural problems.
            </p>
          </section>

          {/* CTA */}
          <div className="p-6 rounded-3xl bg-[#0B1A33] text-white flex flex-col gap-3">
            <h2 className="text-xl sm:text-2xl font-extrabold font-poppins">Tell us your water, we’ll match the frame</h2>
            <p className="text-sm sm:text-base text-[#C7D2E6] leading-relaxed">
              Send us your pond type and salinity and we’ll recommend SS 202 or SS 304 — and what’s in stock in
              Nellore. Aqualion and Sea Boss sets, GST invoice and warranty, delivery across Andhra Pradesh,
              Telangana, Tamil Nadu, Karnataka and Odisha.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="https://wa.me/918688566023?text=Hello%20Karthik%20Traders%2C%20please%20help%20me%20choose%20SS%20202%20or%20SS%20304%20for%20my%20pond."
                target="_blank"
                rel="noopener"
                className="h-11 px-5 rounded-full bg-[#1BA3D9] text-white font-extrabold text-sm inline-flex items-center"
              >
                WhatsApp us
              </a>
              <Link
                href="/aerator-sets"
                className="h-11 px-5 rounded-full bg-white text-[#0B1A33] font-extrabold text-sm inline-flex items-center"
              >
                Browse aerator sets
              </Link>
              <a
                href="tel:+918688566023"
                className="h-11 px-5 rounded-full border border-white/30 text-white font-bold text-sm inline-flex items-center"
              >
                Call +91 86885 66023
              </a>
            </div>
          </div>
        </article>
      </main>

      <Faq
        items={[
          {
            q: 'Is SS 304 or SS 202 better for a paddle wheel aerator frame?',
            a: 'SS 304 is better for brackish and coastal ponds — it has more nickel and chromium, so it resists rust and pitting far longer. SS 202 is cheaper because manganese replaces much of the nickel, and it suits freshwater or low-salinity ponds on a budget, but it corrodes faster in salt water.',
          },
          {
            q: 'Why is SS 202 cheaper than SS 304?',
            a: 'SS 202 replaces most of the expensive nickel in SS 304 with manganese. That lowers the cost but also lowers corrosion resistance, especially against the chlorides in brackish and coastal water, so the frame can rust and pit sooner.',
          },
          {
            q: 'What about SS 316 for aerator frames?',
            a: 'SS 316 adds molybdenum and resists chloride pitting better than both 202 and 304, so it is the usual step up for high-salinity or heavy marine sites. It costs more; for most brackish shrimp ponds SS 304 is the practical choice. Ask us if your site needs 316.',
          },
          {
            q: 'How long does a stainless aerator frame last?',
            a: 'It depends on grade, water salinity and care. In brackish water an SS 304 frame typically lasts well for years, while SS 202 shows rust sooner. Rinsing off salt between crops, keeping rusty bolts away from the stainless, and fixing small rust spots early all extend frame life.',
          },
          {
            q: 'Which frame grade does Karthik Traders supply?',
            a: 'Our aerator sets are available with SS 202 or SS 304 frames. Tell us your pond type and salinity on WhatsApp and we will match the right grade from our Nellore stock.',
          },
        ]}
      />
    </div>
  );
}
