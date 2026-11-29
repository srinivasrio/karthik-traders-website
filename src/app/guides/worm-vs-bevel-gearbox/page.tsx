import Link from 'next/link';
import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import Faq from '@/components/seo/Faq';
import { articleJsonLd } from '@/lib/schema';

const TITLE = 'Worm vs Bevel Gearbox for Paddle Wheel Aerators — Which to Choose';
const DESC =
  'Worm gearbox or bevel gearbox for your paddle wheel aerator? A plain comparison of efficiency, heat, running cost and lifespan for continuous pond duty. From Karthik Traders, Nellore.';

export const metadata: Metadata = {
  title: 'Worm vs Bevel Gearbox for Aerators',
  description: DESC,
  alternates: { canonical: '/guides/worm-vs-bevel-gearbox' },
  openGraph: { title: TITLE, description: DESC, type: 'article' },
};

export default function GearboxGuide() {
  return (
    <div className="min-h-screen bg-[#FBFBFB] text-[#0B1A33] pb-24">
      <JsonLd
        data={articleJsonLd({
          title: TITLE,
          description: DESC,
          href: '/guides/worm-vs-bevel-gearbox',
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
            <span className="text-[#0B1A33] font-bold">Worm vs Bevel Gearbox</span>
          </nav>
          <span className="text-xs font-extrabold tracking-widest text-[#4338CA] uppercase">Buying Guide</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-poppins text-[#0B1A33] leading-tight">
            Worm vs bevel gearbox for paddle wheel aerators
          </h1>
          <p className="text-base sm:text-lg text-[#3D4A63] font-medium leading-relaxed mt-1">
            The gearbox is what turns a fast motor into slow, powerful paddle movement. Here is how worm and
            bevel units really differ — and which suits a pond that runs long hours every day.
          </p>
        </div>
      </section>

      <main className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
        {/* Quick answer */}
        <div className="p-6 rounded-3xl bg-[#E8F9FF] border border-[#C4D9FF] flex flex-col gap-2">
          <span className="text-sm font-extrabold uppercase tracking-wide text-[#4338CA]">Quick answer</span>
          <p className="text-sm sm:text-base text-[#0B1A33] leading-relaxed font-medium">
            For aerators that run many hours a day, a <b>bevel (helical-bevel) gearbox</b> is usually the better
            long-term choice — it is more efficient (~94–97% vs ~50–90% for worm), runs cooler, and lasts longer
            under continuous load, so it saves on power and replacements. A <b>worm gearbox</b> costs less up front
            and is compact, which can make sense for lighter duty or a tighter budget. Whichever you pick,
            <b> keep oil in it</b> — running a gearbox dry is the fastest way to destroy it.
          </p>
        </div>

        <article className="flex flex-col gap-7 text-[#3D4A63] leading-relaxed">
          <section className="flex flex-col gap-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1A33] font-poppins">What each gearbox does</h2>
            <p className="text-sm sm:text-base">
              A <b>worm gearbox</b> uses a screw-like worm driving a toothed wheel. It packs a big speed reduction
              into a small, cheap, quiet package and can hold its load in place (self-locking). The trade-off is
              friction: the worm <i>slides</i> against the wheel, which wastes energy as heat.
            </p>
            <p className="text-sm sm:text-base">
              A <b>bevel gearbox</b> (usually helical-bevel) uses angled gear teeth that mostly <i>roll</i> against
              each other to turn the drive through 90°. That rolling contact loses far less energy, so the unit runs
              cooler and more efficiently, and copes better with the heavy, continuous torque an aerator demands.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1A33] font-poppins">Side by side</h2>
            <div className="overflow-x-auto rounded-2xl border border-[#E3E8F0]">
              <table className="w-full text-sm sm:text-base border-collapse bg-white">
                <thead>
                  <tr className="bg-[#F2F6FC] text-[#0B1A33]">
                    <th className="text-left font-extrabold p-3 sm:p-4">Factor</th>
                    <th className="text-left font-extrabold p-3 sm:p-4">Worm gearbox</th>
                    <th className="text-left font-extrabold p-3 sm:p-4">Bevel gearbox</th>
                  </tr>
                </thead>
                <tbody className="text-[#3D4A63]">
                  {[
                    ['Efficiency', '~50–90% (drops as the ratio rises)', '~94–97%'],
                    ['Heat', 'Runs hotter — friction is the limit', 'Runs cooler'],
                    ['Continuous daily hours', 'OK for lighter / shorter duty', 'Best for long hours'],
                    ['Upfront cost', 'Lower', 'Higher'],
                    ['Running / power cost', 'Higher (more energy lost)', 'Lower (pays back over time)'],
                    ['Size', 'Compact at low ratios', 'Larger'],
                    ['Lifespan under heavy load', 'Shorter', 'Longer'],
                  ].map(([f, w, b], i) => (
                    <tr key={i} className="border-t border-[#E3E8F0]">
                      <td className="p-3 sm:p-4 font-semibold text-[#0B1A33]">{f}</td>
                      <td className="p-3 sm:p-4">{w}</td>
                      <td className="p-3 sm:p-4">{b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs sm:text-sm text-[#5B6880]">
              Figures are typical industrial ranges; worm efficiency in particular depends heavily on the reduction
              ratio. Always check the rating for the exact HP and ratio you need.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1A33] font-poppins">Why it matters more for aerators</h2>
            <p className="text-sm sm:text-base">
              A paddle wheel aerator is not an occasional machine — it often runs 10–20 hours a day for a whole crop,
              at low speed and high torque, out in sun and brackish spray. Two things follow. First, <b>efficiency
              becomes money</b>: a few percent lost to friction, multiplied by thousands of running hours, is a real
              line on your electricity bill. Second, <b>heat becomes the enemy</b>: a worm unit that runs hot under
              continuous load ages its oil and gears faster, so it can need replacing sooner. That is why bevel
              gearboxes are the usual pick for heavy, all-day ponds, while worm units stay popular where cost and
              compact size matter more than running hours.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1A33] font-poppins">So which should you buy?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-white border border-[#E3E8F0] flex flex-col gap-2">
                <h3 className="font-extrabold text-[#0B1A33]">Choose a bevel gearbox if…</h3>
                <ul className="list-disc pl-5 space-y-1 text-sm sm:text-base">
                  <li>The aerator runs long hours daily, all crop</li>
                  <li>You want lower running cost and longer life</li>
                  <li>It is a heavier / higher-HP set</li>
                  <li>You want the premium, lowest-worry option</li>
                </ul>
              </div>
              <div className="p-5 rounded-2xl bg-white border border-[#E3E8F0] flex flex-col gap-2">
                <h3 className="font-extrabold text-[#0B1A33]">A worm gearbox can work if…</h3>
                <ul className="list-disc pl-5 space-y-1 text-sm sm:text-base">
                  <li>Budget up front is the main constraint</li>
                  <li>Running hours are lighter or seasonal</li>
                  <li>You need a compact, simple unit</li>
                  <li>You will keep it well-oiled and watch the heat</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1A33] font-poppins">Oil is not optional</h2>
            <p className="text-sm sm:text-base">
              Both types live or die by lubrication. Running a gearbox <b>without oil</b>, or letting <b>water get
              inside</b>, will wreck it quickly — and, on our products, <b>voids the warranty</b>. Check the oil
              level on schedule, top up or change it as the manual says, and keep the breather and seals intact so
              pond water and spray stay out. A ten-minute oil check is far cheaper than a new gearbox mid-crop. See
              our full <Link href="/refund-policy" className="font-bold text-[#4338CA] hover:underline">warranty &amp; return policy</Link> for details.
            </p>
          </section>

          {/* CTA */}
          <div className="p-6 rounded-3xl bg-[#0B1A33] text-white flex flex-col gap-3">
            <h2 className="text-xl sm:text-2xl font-extrabold font-poppins">Not sure which fits your set?</h2>
            <p className="text-sm sm:text-base text-[#C7D2E6] leading-relaxed">
              Tell us your aerator HP, daily running hours and budget, and we will recommend the right worm or bevel
              gearbox from our Nellore stock — Aqualion and Sea Boss, with GST invoice and warranty.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="https://wa.me/918688566023?text=Hello%20Karthik%20Traders%2C%20please%20help%20me%20choose%20a%20gearbox%20for%20my%20aerator."
                target="_blank"
                rel="noopener"
                className="h-11 px-5 rounded-full bg-[#1BA3D9] text-white font-extrabold text-sm inline-flex items-center"
              >
                WhatsApp us
              </a>
              <Link
                href="/products"
                className="h-11 px-5 rounded-full bg-white text-[#0B1A33] font-extrabold text-sm inline-flex items-center"
              >
                Browse motors &amp; gearboxes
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
            q: 'Is a worm or bevel gearbox better for a paddle wheel aerator?',
            a: 'For aerators that run long hours daily, a bevel (helical-bevel) gearbox is usually better — higher efficiency (~94–97% vs ~50–90% for worm), lower heat, and longer life under continuous load, so it saves power and lasts longer. Worm gearboxes cost less up front and are compact, which can suit lighter duty or a tighter budget.',
          },
          {
            q: 'Why is a worm gearbox cheaper?',
            a: 'A worm gearbox is simpler and more compact, giving a large speed reduction in one small, low-cost unit. The trade-off is efficiency: the worm slides against the wheel, losing more energy as heat, so running cost and heat are higher — which matters most when the aerator runs many hours a day.',
          },
          {
            q: 'Does a bevel gearbox really save money?',
            a: 'Over thousands of running hours, the few percent of extra efficiency and the longer lifespan add up. In high-duty service the higher purchase price of a bevel unit often pays back within a couple of years through lower power use and fewer replacements. For light or seasonal use the saving is smaller.',
          },
          {
            q: 'What is the most common gearbox failure?',
            a: 'Running without oil or letting water get inside. Both cause rapid wear and overheating, and on our products they void the warranty. Check the oil regularly, keep seals and the breather intact, and the gearbox will last its full life.',
          },
          {
            q: 'Which gearbox does Karthik Traders stock?',
            a: 'We stock both worm and bevel gearboxes in Aqualion and Sea Boss, in the common aerator ratios. Send us your HP, daily running hours and budget on WhatsApp and we will match the right one from our Nellore stock.',
          },
        ]}
      />
    </div>
  );
}
