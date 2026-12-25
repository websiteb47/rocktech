import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { PORTFOLIO_PROJECTS, type ProjectItem } from '../data/siteData';
import { ProjectDetailModal } from '../components/ProjectDetailModal';
import { usePageSeo } from '../hooks/usePageSeo';

const CATEGORIES = ['All', 'Custom Software', 'AI & Automation', 'Web & SaaS', 'Mobile Apps', 'Cloud & DevOps'];

export function PortfolioPage() {
  usePageSeo({
    title: 'Portfolio & Projects | ROCKTECH',
    description:
      'Explore ROCKTECH project showcases and engineering reference blueprints across ERP, AI workflow automation, e-commerce, mobile apps, and AWS DevOps.',
    path: '/portfolio',
  });

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filtered =
    selectedCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="bg-[#050608] text-white">
      <PageHero
        eyebrow="Portfolio / Projects"
        title="Engineering showcases & solution blueprints."
        description="Inspect the architectures, technologies, and business outcomes behind our core platforms. Select any showcase to explore challenge, solution, and technical stack details."
      >
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg text-[13px] font-semibold transition-all cursor-pointer ${
                selectedCategory === category
                  ? 'bg-[#f8d30f] text-[#050608]'
                  : 'bg-white/[0.07] hover:bg-white/[0.14] text-slate-200 border border-white/10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </PageHero>

      <section className="py-16 sm:py-24 max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <motion.article
              layout
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              onClick={() => setActiveProject(project)}
              className="group glass-card rounded-2xl overflow-hidden flex flex-col cursor-pointer"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#0e151d]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b1016] via-transparent to-transparent project-card-scrim" />
                <div className="absolute top-3.5 left-3.5 flex items-center gap-2 on-dark-surface">
                  <span className="px-2.5 py-1 rounded-md bg-black/70 backdrop-blur-md border border-white/15 text-[11px] font-semibold text-[#f8d30f] light-keep-white">
                    {project.category}
                  </span>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <div className="text-[11px] uppercase tracking-[0.14em] text-slate-500 font-semibold mb-1.5">
                  {project.status}
                </div>
                <h2 className="text-[1.2rem] font-bold text-white mb-2 group-hover:text-[#38a5ff] transition-colors">
                  {project.title}
                </h2>
                <p className="text-[13.5px] leading-relaxed text-slate-400 mb-4 flex-1">
                  {project.subtitle}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-white/[0.06] text-[11.5px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="pt-3 border-t border-white/[0.07] inline-flex items-center gap-1.5 text-[13px] font-semibold text-white group-hover:text-[#f8d30f] transition-colors">
                  View Case Breakdown
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-16 rounded-2xl p-8 sm:p-10 bg-[#0c1118] border border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">
              Have a custom product specification in mind?
            </h3>
            <p className="text-slate-400 text-[14.5px]">
              We can walk you through a tailored architecture plan and estimate for your exact use case.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#f8d30f] hover:bg-[#ffe138] text-[#050608] text-[14px] font-bold shrink-0"
          >
            Start Your Project
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <ProjectDetailModal project={activeProject} onClose={() => setActiveProject(null)} />
    </div>
  );
}

