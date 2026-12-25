import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Target, Eye, Layers, Sparkles } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { PHASE_TWO_ROADMAP, SITE_CONFIG, WHY_CHOOSE_ITEMS } from '../data/siteData';
import { DynamicIcon } from '../components/Icons';
import { usePageSeo } from '../hooks/usePageSeo';
import { useTheme } from '../context/ThemeContext';

export function AboutPage() {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  usePageSeo({
    title: 'About Us | ROCKTECH',
    description:
      'Learn about ROCKTECH, our mission, vision, engineering methodology, and commitment to scalable software development and AI automation.',
    path: '/about',
  });

  return (
    <div className="bg-[#050608] text-white">
      <PageHero
        eyebrow="About ROCKTECH"
        title="Engineering technology that earns long-term trust."
        description="ROCKTECH combines clean software engineering, practical AI automation, and scalable cloud architecture to help startups, SMBs, and enterprises build dependable digital products."
      >
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#f8d30f] hover:bg-[#ffe138] text-[#050608] text-[14px] font-bold transition-colors"
        >
          Start a Conversation
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          to="/services"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg glass-pill hover:bg-white/[0.15] text-white text-[14px] font-semibold transition-colors"
        >
          Explore Capabilities
        </Link>
      </PageHero>

      {/* Brand Identity & Story */}
      <section className="py-20 sm:py-24 max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
              Built on professionalism, technical depth, and clear communication.
            </h2>
            <p className="text-[15.5px] leading-relaxed text-slate-300">
              Every organization reaches a stage where generic tools and manual spreadsheets slow
              progress down. ROCKTECH exists to close that gap—designing and delivering tailored
              web platforms, mobile apps, ERP/CRM systems, and intelligent automation pipelines that
              align directly with business strategy.
            </p>
            <p className="text-[15.5px] leading-relaxed text-slate-400">
              From initial architecture discovery through deployment and ongoing support, we
              prioritize maintainable code, security best practices, responsive UX, and transparent
              delivery milestones.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-5 rounded-xl bg-[#0c1118] border border-white/[0.08]">
                <Target className="w-5 h-5 text-[#f8d30f] mb-3" />
                <h3 className="text-[16px] font-bold text-white mb-1.5">Mission</h3>
                <p className="text-[13.5px] text-slate-400 leading-relaxed">
                  Deliver innovative, reliable, and scalable software solutions that solve tangible
                  business challenges and accelerate digital growth.
                </p>
              </div>
              <div className="p-5 rounded-xl bg-[#0c1118] border border-white/[0.08]">
                <Eye className="w-5 h-5 text-[#38a5ff] mb-3" />
                <h3 className="text-[16px] font-bold text-white mb-1.5">Vision</h3>
                <p className="text-[13.5px] text-slate-400 leading-relaxed">
                  Become a long-term technology partner recognized for engineering precision, AI
                  readiness, and customer-focused execution.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#0d141d]">
              <img
                src="/images/solution-erp.jpg"
                alt="ROCKTECH software design showcase"
                className="w-full h-72 sm:h-80 object-cover"
                loading="lazy"
              />
              <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/[0.07]">
                <div>
                  <div className="text-[12px] uppercase tracking-[0.16em] text-[#38a5ff] font-semibold">
                    Brand Promise
                  </div>
                  <div className="text-[16px] font-bold text-white mt-0.5">
                    {SITE_CONFIG.tagline}
                  </div>
                </div>
                <img
                  src={isLight ? SITE_CONFIG.logoBlue : SITE_CONFIG.logoWhite}
                  alt="ROCKTECH logo"
                  className="h-12 w-auto shrink-0"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Grid */}
      <section className="py-20 bg-[#080c12] border-y border-white/[0.06]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-10">
          <div className="max-w-2xl mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
              Principles that guide every build.
            </h2>
            <p className="text-slate-400 text-[15.5px]">
              Six commitments that shape how we architect, communicate, and support your software.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl bg-[#0d131c] border border-white/[0.08]"
              >
                <div className="w-10 h-10 rounded-lg bg-[#006bc6]/20 text-[#38a5ff] flex items-center justify-center mb-4">
                  <DynamicIcon name={item.iconName} className="w-5 h-5" />
                </div>
                <h3 className="text-[1.1rem] font-bold text-white mb-2">{item.title}</h3>
                <p className="text-[14px] text-slate-400 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap Phase 2 */}
      <section className="py-20 max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-10">
        <div className="rounded-3xl p-8 sm:p-12 bg-[#0c1118] border border-white/[0.09]">
          <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#38a5ff] mb-3">
            <Sparkles className="w-4 h-4 text-[#f8d30f]" />
            Platform Evolution — Phase 2
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            What&apos;s ahead on the ROCKTECH roadmap
          </h2>
          <p className="text-slate-400 max-w-2xl text-[15px] mb-8">
            Our digital ecosystem is engineered to expand seamlessly with dedicated client tools,
            self-service estimation, and technical publishing.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {PHASE_TWO_ROADMAP.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2.5 p-4 rounded-xl bg-white/[0.03] border border-white/[0.07] text-[13.5px] font-medium text-slate-200"
              >
                <Layers className="w-4 h-4 text-[#f8d30f] shrink-0" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

