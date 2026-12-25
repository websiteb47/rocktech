import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { AutoScrollRow } from '../components/AutoScrollRow';
import { INDUSTRIES } from '../data/siteData';
import { usePageSeo } from '../hooks/usePageSeo';

export function IndustriesPage() {
  usePageSeo({
    title: 'Industries We Serve | ROCKTECH',
    description:
      'ROCKTECH builds tailored software and AI automation solutions for Healthcare, Education, E-commerce, Manufacturing, Real Estate, Finance, and SMBs.',
    path: '/industries',
  });

  return (
    <div className="bg-[#050608] text-white">
      <PageHero
        eyebrow="Industries We Serve"
        title="Domain-aware software tailored to how your sector operates."
        description="Whether you manage patient appointments, multi-campus academic records, high-volume e-commerce orders, or manufacturing inventory, we design systems aligned with real operational realities."
      >
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#f8d30f] hover:bg-[#ffe138] text-[#050608] text-[14px] font-bold transition-colors"
        >
          Discuss Your Industry
          <ArrowRight className="w-4 h-4" />
        </Link>
      </PageHero>

      <section className="relative py-14 sm:py-20 bg-[#050608] overflow-hidden">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-10 mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Sectors we empower with custom technology
            </h2>
            <p className="text-[14.5px] text-slate-400 mt-1">
              Hover, swipe, or use the controls to explore every industry solution.
            </p>
          </div>
          <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#38a5ff]">
            7 Specialized Sectors
          </span>
        </div>

        <AutoScrollRow
          label="Industries"
          durationSeconds={42}
          fadeTone="primary"
          itemClassName="w-[300px] sm:w-[345px] lg:w-[370px]"
        >
          {INDUSTRIES.map((industry, idx) => (
            <article
              key={industry.id}
              id={industry.id}
              style={{ backgroundImage: industry.gradient }}
              className="scroll-mt-24 on-dark-surface relative overflow-hidden rounded-[26px] p-6 sm:p-7 h-full flex flex-col justify-between shadow-[0_22px_50px_-22px_rgba(0,0,0,0.45)] border border-white/20 group transition-transform duration-300 hover:-translate-y-1"
            >
              {/* Soft ambient glow orb */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full blur-2xl ${industry.glow}`}
              />

              <div className="relative z-10">
                {/* Top sector number pill */}
                <div className="flex items-center justify-end mb-5">
                  <span className="px-2.5 py-1 rounded-full bg-white/18 backdrop-blur-md border border-white/25 text-[11px] font-bold tracking-wider text-white light-keep-white">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="text-[1.45rem] font-extrabold text-white light-keep-white leading-tight mb-2.5">
                  {industry.name}
                </h3>
                <p className="text-[14px] leading-relaxed text-white/85 light-keep-white mb-6">
                  {industry.summary}
                </p>

                {/* Modern pill tags instead of bullet lists */}
                <div className="flex flex-wrap gap-2 mb-7">
                  {industry.capabilities.map((cap) => (
                    <span
                      key={cap}
                      className="px-3 py-1 rounded-full bg-white/18 backdrop-blur-md border border-white/25 text-[11.5px] font-semibold text-white light-keep-white"
                    >
                      {cap}
                    </span>
                  ))}
                </div>
              </div>

              {/* Crisp white action pill button */}
              <div className="relative z-10 pt-2">
                <Link
                  to={`/contact?service=${encodeURIComponent(`${industry.name} Software Solution`)}`}
                  style={{ color: '#0f172a', backgroundColor: '#ffffff' }}
                  className="inline-flex items-center justify-between gap-3 w-full pl-5 pr-2 py-2 rounded-full text-[13.5px] font-bold shadow-lg transition-transform duration-200 hover:scale-[1.02]"
                >
                  <span>Plan a Project</span>
                  <span
                    style={{ backgroundImage: industry.gradient }}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-white light-keep-white shrink-0"
                  >
                    <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                  </span>
                </Link>
              </div>
            </article>
          ))}
        </AutoScrollRow>

        {/* Compact custom sector callout below the scroll track */}
        <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-10 mt-14">
          <div className="rounded-2xl p-6 sm:p-8 bg-[#0c1118] border border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#f8d30f] text-[#050608] flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-white">
                  Working in a specialized or emerging sector?
                </h3>
                <p className="text-[14px] text-slate-400 mt-0.5">
                  We architect custom software, ERP platforms, and AI automation tailored to any operational workflow.
                </p>
              </div>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#f8d30f] hover:bg-[#ffe138] text-[#050608] text-[14px] font-bold shrink-0 transition-colors"
            >
              Tell Us Your Needs
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
