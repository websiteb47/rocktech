import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { SOLUTIONS_SHOWCASE } from '../data/siteData';
import { usePageSeo } from '../hooks/usePageSeo';

export function SolutionsPage() {
  usePageSeo({
    title: 'Our Solutions | ROCKTECH Enterprise Platforms & AI',
    description:
      'Discover ROCKTECH ready-to-customize digital solutions: Business ERP Core, AI Copilot & Workflow Studio, School Management System, and Cloud Launch Foundation.',
    path: '/solutions',
  });

  return (
    <div className="bg-[#050608] text-white">
      <PageHero
        eyebrow="Our Solutions"
        title="Modular platforms engineered to launch faster and scale effortlessly."
        description="Instead of starting from zero, accelerate delivery with ROCKTECH's proven architectural blueprints customized precisely around your workflows, brand, and compliance needs."
      >
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#f8d30f] hover:bg-[#ffe138] text-[#050608] text-[14px] font-bold transition-colors"
        >
          Schedule a Solution Demo
          <ArrowRight className="w-4 h-4" />
        </Link>
      </PageHero>

      <section className="py-16 sm:py-24 max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-10 space-y-16">
        {SOLUTIONS_SHOWCASE.map((solution, idx) => (
          <motion.div
            key={solution.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45 }}
            className="rounded-3xl overflow-hidden bg-[#0c1118] border border-white/[0.09] grid grid-cols-1 lg:grid-cols-12"
          >
            <div className={`lg:col-span-6 relative min-h-[280px] ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
              <img
                src={solution.image}
                alt={solution.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c1118]/70 via-transparent to-transparent lg:bg-none" />
            </div>

            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center space-y-5">
              <span className="inline-flex self-start px-3 py-1 rounded-full bg-[#006bc6]/25 border border-[#38a5ff]/35 text-[11.5px] font-semibold uppercase tracking-wider text-[#38a5ff]">
                {solution.badge}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
                {solution.title}
              </h2>
              <p className="text-[15px] leading-relaxed text-slate-300">
                {solution.description}
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {solution.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-2 text-[13.5px] text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-[#f8d30f] shrink-0" />
                    {feat}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 pt-2">
                {solution.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-md bg-white/[0.06] border border-white/10 text-[12px] font-medium text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="pt-3">
                <Link
                  to={`/contact?service=${encodeURIComponent(solution.title)}`}
                  className="inline-flex items-center gap-2 text-[14px] font-bold text-[#f8d30f] hover:text-white transition-colors"
                >
                  Request Custom Proposal
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </section>
    </div>
  );
}

