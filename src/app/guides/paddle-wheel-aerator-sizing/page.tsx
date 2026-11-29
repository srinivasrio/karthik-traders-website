import Link from 'next/link';
import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import Faq from '@/components/seo/Faq';
import { articleJsonLd } from '@/lib/schema';

const TITLE = 'How to Size a Paddle Wheel Aerator for Your Pond (HP per Acre Guide)';
const DESC =
  'A practical guide to sizing paddle wheel aerators for shrimp and fish ponds — HP per acre, HP per tonne of biomass, a worked example, and aerator placement. From Karthik Traders, Nellore.';

export const metadata: Metadata = {
  title: 'Paddle Wheel Aerator Sizing Guide (HP per Acre)',
  description: DESC,
  alternates: { canonical: '/guides/paddle-wheel-aerator-sizing' },
  openGraph: { title: TITLE, description: DESC, type: 'article' },
};

export default function AeratorSizingGuide() {
  return (
    <div className="min-h-screen bg-[#FBFBFB] text-[#0B1A33] pb-24">
      <JsonLd
        data={articleJsonLd({
          title: TITLE,
          description: DESC,
          href: '/guides/paddle-wheel-aerator-sizing',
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
            <span className="text-[#0B1A33] font-bold">Aerator Sizing</span>
          </nav>
          <span className="text-xs font-extrabold tracking-widest text-[#4338CA] uppercase">Buying Guide</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-poppins text-[#0B1A33] leading-tight">
            How to size a paddle wheel aerator for your pond
          </h1>
          <p className="text-base sm:text-lg text-[#3D4A63] font-medium leading-relaxed mt-1">
            How much aeration horsepower a shrimp or fish pond actually needs — by pond area, by stocking,
            and where to place the aerators for a clean circular current.
          </p>
        </div>
      </section>

      <main className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
        {/* Quick answer */}
        <div className="p-6 rounded-3xl bg-[#E8F9FF] border border-[#C4D9FF] flex flex-col gap-2">
          <span className="text-sm font-extrabold uppercase tracking-wide text-[#4338CA]">Quick answer</span>
          <p className="text-sm sm:text-base text-[#0B1A33] leading-relaxed font-medium">
            Two rules of thumb are used across the industry. By <b>pond area</b>: roughly <b>1–2 HP/acre</b> for
            lightly stocked fish ponds, <b>3–5 HP/acre</b> for semi-intensive shrimp, and <b>6–10 HP/acre</b> for
            intensive vannamei. By <b>biomass</b>: about <b>1 HP for every 400–600 kg</b> of expected harvest
            (roughly <b>2.5 HP per tonne</b> of shrimp). Size to whichever is higher, then confirm with a dissolved
            oxygen meter on your own pond. These are starting estimates, not fixed rules.
          </p>
        </div>

        <article className="flex flex-col gap-7 text-[#3D4A63] leading-relaxed">
          <section className="flex flex-col gap-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1A33] font-poppins">Why aeration decides your harvest</h2>
            <p className="text-sm sm:text-base">
              In an intensively stocked pond, the shrimp, the feed and the algae all consume oxygen — fastest at
              night and just before dawn, when photosynthesis has stopped. If dissolved oxygen (DO) drops below
              about <b>4 mg/L</b>, shrimp stop feeding, grow slower and become disease-prone; below ~2 mg/L you risk
              a kill. Paddle wheel aerators add oxygen and, just as importantly, keep the water moving so sludge is
              swept to the centre instead of rotting on the pond floor. Under-aerating is the single most common
              reason a pond underperforms — so most farmers size for the <b>worst hour of the night</b>, not the average.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1A33] font-poppins">Method 1 — size by pond area</h2>
            <p className="text-sm sm:text-base">
              The quickest estimate is horsepower per surface acre. It scales with how heavily you stock:
            </p>
            <div className="overflow-x-auto rounded-2xl border border-[#E3E8F0]">
              <table className="w-full text-sm sm:text-base border-collapse bg-white">
                <thead>
                  <tr className="bg-[#F2F6FC] text-[#0B1A33]">
                    <th className="text-left font-extrabold p-3 sm:p-4">Pond type / stocking</th>
                    <th className="text-left font-extrabold p-3 sm:p-4">Aeration</th>
                    <th className="text-left font-extrabold p-3 sm:p-4">2 HP sets per acre</th>
                  </tr>
                </thead>
                <tbody className="text-[#3D4A63]">
                  <tr className="border-t border-[#E3E8F0]">
                    <td className="p-3 sm:p-4">Fish pond (carp, tilapia), low density</td>
                    <td className="p-3 sm:p-4 font-semibold">1–2 HP/acre</td>
                    <td className="p-3 sm:p-4">1</td>
                  </tr>
                  <tr className="border-t border-[#E3E8F0]">
                    <td className="p-3 sm:p-4">Semi-intensive shrimp (~30–50 PL/m²)</td>
                    <td className="p-3 sm:p-4 font-semibold">3–5 HP/acre</td>
                    <td className="p-3 sm:p-4">2–3</td>
                  </tr>
                  <tr className="border-t border-[#E3E8F0]">
                    <td className="p-3 sm:p-4">Intensive vannamei (60+ PL/m²)</td>
                    <td className="p-3 sm:p-4 font-semibold">6–10 HP/acre</td>
                    <td className="p-3 sm:p-4">3–5</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs sm:text-sm text-[#5B6880]">
              1 hectare ≈ 2.47 acres, so the intensive band above is the same as the commonly quoted ~15–24 HP/ha.
              Deeper ponds, higher temperatures and low salinity all push you toward the top of each range.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1A33] font-poppins">Method 2 — size by biomass</h2>
            <p className="text-sm sm:text-base">
              A more precise way is to size against the shrimp weight you expect to be carrying near harvest, because
              that is when oxygen demand peaks. The widely used rule of thumb is about <b>1 HP of paddle wheel
              aeration per 400–600 kg</b> of shrimp biomass — or roughly <b>2.5 HP per tonne</b> for standard
              paddlewheels (closer to <b>3.2 HP per tonne</b> for long-arm paddlewheels, which move more water per unit).
              Estimate your peak biomass as <i>number of shrimp × target weight</i>, divide by your kg-per-HP figure,
              and round up.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1A33] font-poppins">Worked example</h2>
            <div className="p-5 rounded-2xl bg-white border border-[#E3E8F0] flex flex-col gap-2">
              <p className="text-sm sm:text-base">
                A <b>1-acre vannamei pond</b> stocked to target around <b>4 tonnes</b> at harvest:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm sm:text-base">
                <li>Biomass method: 4 tonnes × 2.5 HP/tonne = <b>~10 HP</b></li>
                <li>Area method: intensive ≈ 6–10 HP/acre → <b>up to 10 HP</b></li>
                <li>Both agree, so plan around <b>10 HP</b> → <b>five 2 HP four-paddle sets</b></li>
              </ul>
              <p className="text-sm sm:text-base">
                Start the aerators progressively as biomass grows — you rarely need all of them running in the first
                month — and keep a spare so a breakdown never leaves the pond short at 3 a.m.
              </p>
            </div>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1A33] font-poppins">Placement matters as much as horsepower</h2>
            <p className="text-sm sm:text-base">
              The same horsepower aerates far better when it is positioned to create one smooth <b>circular current</b>.
              Set paddle wheels along the sides — about <b>30% of the way in</b> from each bank — angled so the whole
              pond turns in one direction. That sweeps settled sludge and detritus toward the centre (where it can be
              drained or siphoned) and keeps the corners from going stagnant. Square and round ponds circulate best;
              in long rectangular ponds, stage the aerators to keep the flow moving end to end. Avoid pointing two
              units head-on against each other — opposing flows cancel out and waste power.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1A33] font-poppins">A note on honesty with the numbers</h2>
            <p className="text-sm sm:text-base">
              Published figures vary widely — extension services, researchers and manufacturers all quote different
              ranges — because the right answer depends on your stocking density, feeding rate, water temperature,
              salinity and pond depth. Treat everything above as a <b>starting estimate</b>. The only way to know you
              have enough is to measure DO on your own pond before dawn and add aeration if it dips below ~4 mg/L.
              When in doubt, size up: the cost of one extra 2 HP set is small next to the cost of a crash.
            </p>
          </section>

          {/* CTA */}
          <div className="p-6 rounded-3xl bg-[#0B1A33] text-white flex flex-col gap-3">
            <h2 className="text-xl sm:text-2xl font-extrabold font-poppins">Want us to size it for your pond?</h2>
            <p className="text-sm sm:text-base text-[#C7D2E6] leading-relaxed">
              Tell us your pond area, depth, species and target stocking, and we will recommend the exact number and
              size of sets — and what is in stock in Nellore. Delivery across Andhra Pradesh, Telangana, Tamil Nadu,
              Karnataka and Odisha.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="https://wa.me/918688566023?text=Hello%20Karthik%20Traders%2C%20please%20help%20me%20size%20aerators%20for%20my%20pond."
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
            q: 'How many paddle wheel aerators do I need per acre?',
            a: 'As a starting estimate, 1 HP per acre for lightly stocked fish ponds, 3–5 HP per acre for semi-intensive shrimp, and 6–10 HP per acre for intensive vannamei. With common 2 HP four-paddle sets that is roughly one set per acre for fish ponds and up to five for intensive shrimp. Confirm with a dissolved oxygen reading on your own pond.',
          },
          {
            q: 'How much aeration per tonne of shrimp?',
            a: 'About 2.5 HP of paddle wheel aeration per tonne of shrimp biomass for standard paddlewheels, or roughly 1 HP for every 400–600 kg. Long-arm paddlewheels move more water, so around 3.2 HP per tonne is quoted. Size against peak biomass near harvest, when oxygen demand is highest.',
          },
          {
            q: 'Where should paddle wheel aerators be placed in the pond?',
            a: 'Along the sides, about 30% in from each bank, angled so the whole pond turns in one circular direction. This sweeps sludge to the centre and keeps corners from going stagnant. Avoid aiming two units against each other, which cancels the flow.',
          },
          {
            q: 'When should I run the aerators?',
            a: 'Oxygen is lowest at night and just before dawn, so aeration matters most from late evening to sunrise. Early in the cycle you may run fewer units; as biomass and feed increase, run more. During plankton crashes or hot still weather, run them continuously.',
          },
          {
            q: 'What size aerator set does Karthik Traders recommend?',
            a: 'A 2 HP four-paddle set is the most common building block for shrimp ponds. The number you need depends on pond area, depth and stocking — send us the details on WhatsApp and we will match the right quantity from our Nellore stock.',
          },
        ]}
      />
    </div>
  );
}
