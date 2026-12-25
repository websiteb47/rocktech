import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Play,
  CheckCircle2,
  ShieldCheck,
  MessageSquareQuote,
  ArrowUpRight,
  Sparkles,
  Bot,
  Workflow,
  Zap,
  Cpu,
} from 'lucide-react';
import {
  INDUSTRIES,
  PORTFOLIO_PROJECTS,
  SERVICE_CATEGORIES,
  SITE_CONFIG,
  WHY_CHOOSE_ITEMS,
  type ProjectItem,
} from '../data/siteData';
import { DynamicIcon } from '../components/Icons';
import { AutoScrollRow } from '../components/AutoScrollRow';
import { WatchIntroModal } from '../components/WatchIntroModal';
import { ProjectDetailModal } from '../components/ProjectDetailModal';
import { usePageSeo } from '../hooks/usePageSeo';
import { useTheme } from '../context/ThemeContext';

export function HomePage() {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  usePageSeo({
    title: 'ROCKTECH | Building Powerful Digital Solutions for a Smarter Future.',
    description:
      'ROCKTECH empowers businesses with innovative software development, AI automation, mobile apps, ERP/CRM systems, and scalable cloud solutions.',
    path: '/',
  });

  const [introOpen, setIntroOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  return (
    <div className="bg-[#050608] text-white">
      {/* ============================================================
          1. HERO SECTION — Dark: Insta360 Volumetric | Light: Pastel Editorial View
          ============================================================ */}
      {isLight ? (
        <section className="relative min-h-[100svh] flex flex-col justify-center pt-[86px] overflow-hidden hero-light-pastel border-b border-slate-200/70">
          {/* Decorative glossy 3D floating spheres visible on mobile & desktop */}
          <div
            aria-hidden="true"
            className="absolute -left-8 top-[102px] sm:-left-12 sm:top-[24%] lg:-left-10 w-16 h-16 sm:w-28 sm:h-28 lg:w-40 lg:h-40 rounded-full light-orb-primary animate-float-orb pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute -right-5 top-[60%] sm:top-auto sm:right-[6%] sm:bottom-[16%] w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rounded-full light-orb-secondary opacity-90 sm:opacity-85 animate-float-orb-slow pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute right-[10%] top-[124px] sm:right-[24%] sm:top-[18%] w-5 h-5 sm:w-8 sm:h-8 rounded-full bg-[#c4b5fd]/65 blur-[0.5px] pointer-events-none"
          />

          <div className="relative z-10 max-w-[1380px] w-full mx-auto px-5 sm:px-6 lg:px-14 py-14 sm:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Left: Bold black typography + blue pill badge + dual circular-arrow pill buttons */}
              <div className="lg:col-span-7 max-w-[680px]">
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#dceaff] border border-[#0067d5]/15 text-[13px] font-semibold text-[#0067d5] mb-6"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0067d5]" />
                  ROCKTECH · Trusted Software & AI Partner
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.06 }}
                  className="text-[2.6rem] sm:text-[3.7rem] lg:text-[4.35rem] font-extrabold leading-[1.06] tracking-[-0.032em] text-[#090c12]"
                >
                  Building Powerful Digital Solutions for a Smarter Future.
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.14 }}
                  className="mt-6 text-[16.5px] sm:text-[18px] leading-relaxed text-[#475569] max-w-[560px]"
                >
                  ROCKTECH empowers businesses with innovative software development, AI automation
                  and scalable digital solutions.
                </motion.p>

                {/* Signature Pill CTA Buttons with circular arrow badges (matching reference) */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.22 }}
                  className="mt-9 flex flex-wrap items-center gap-4"
                >
                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-3.5 pl-6 pr-2.5 py-2.5 rounded-full bg-[#0067d5] hover:bg-[#0054b0] text-white light-keep-white text-[15px] font-bold tracking-tight transition-all duration-200 shadow-[0_14px_30px_-10px_rgba(0,103,213,0.5)] hover:shadow-[0_18px_36px_-10px_rgba(0,103,213,0.62)]"
                  >
                    <span>Get a Free Consultation</span>
                    <span className="w-9 h-9 rounded-full bg-white text-[#0067d5] flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                    </span>
                  </Link>

                  <Link
                    to="/services"
                    className="group inline-flex items-center gap-3.5 pl-6 pr-2.5 py-2.5 rounded-full bg-white/85 hover:bg-[#edf5ff] border-[1.5px] border-[#0067d5]/45 hover:border-[#0067d5] text-[#0067d5] text-[15px] font-bold tracking-tight transition-all duration-200"
                  >
                    <span>Explore Our Services</span>
                    <span className="w-9 h-9 rounded-full bg-[#0067d5] text-white light-keep-white flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                    </span>
                  </Link>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.55, delay: 0.3 }}
                  className="mt-7 flex flex-wrap items-center gap-5 text-[13.5px] font-medium text-[#475569]"
                >
                  <button
                    type="button"
                    onClick={() => setIntroOpen(true)}
                    className="inline-flex items-center gap-2 text-[#0067d5] hover:text-[#004a99] font-semibold cursor-pointer group"
                  >
                    <span className="w-7 h-7 rounded-full bg-[#dceaff] flex items-center justify-center group-hover:bg-[#0067d5] group-hover:text-white transition-colors">
                      <Play className="w-3 h-3 fill-current ml-0.5" />
                    </span>
                    Watch engineering overview
                  </button>
                  <span className="hidden sm:inline text-slate-300">|</span>
                  <span>Web · Mobile · ERP &amp; CRM · AI · AWS</span>
                </motion.div>
              </div>

              {/* Right: Bright AI-powered frosted showcase card harmonized with Light Mode */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.16 }}
                className="lg:col-span-5"
              >
                <div className="relative rounded-3xl p-4 sm:p-5 bg-white/85 backdrop-blur-xl border border-white shadow-[0_28px_70px_-24px_rgba(79,70,229,0.22)]">
                  {/* Luminous bright AI Workflow & Neural Core visual */}
                  <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#eef4ff] via-[#f6f1ff] to-[#fdf2f8] border border-[#0067d5]/12 p-5 sm:p-6">
                    {/* Ambient pastel glow blobs */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-10 -right-10 w-36 h-36 rounded-full bg-[#38bdf8]/25 blur-2xl"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-[#a78bfa]/25 blur-2xl"
                    />

                    {/* Card header */}
                    <div className="relative flex items-center justify-between mb-5">
                      <div className="flex items-center gap-2.5">
                        <span className="w-8 h-8 rounded-xl bg-[#0067d5] text-white light-keep-white flex items-center justify-center shadow-[0_6px_16px_rgba(0,103,213,0.3)]">
                          <Sparkles className="w-4 h-4" />
                        </span>
                        <div>
                          <div className="text-[13px] font-bold text-[#0b1220] leading-tight">
                            ROCKTECH AI Engine
                          </div>
                          <div className="text-[11px] font-medium text-[#475569]">
                            Intelligent Automation Studio
                          </div>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 border border-emerald-200 text-[11px] font-semibold text-emerald-700 shadow-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        Active
                      </span>
                    </div>

                    {/* Central Neural Core & Connected Workflow Nodes */}
                    <div className="relative flex items-center justify-center py-6 my-1">
                      {/* Soft concentric orbit rings */}
                      <div
                        aria-hidden="true"
                        className="absolute w-44 h-44 sm:w-52 sm:h-52 rounded-full border border-[#0067d5]/15"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute w-32 h-32 sm:w-36 sm:h-36 rounded-full border border-dashed border-[#7c3aed]/25"
                      />

                      {/* Floating orbit node pills */}
                      <motion.div
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute left-0 sm:left-2 top-3 flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/95 border border-slate-200/80 shadow-[0_10px_24px_-10px_rgba(15,23,42,0.18)]"
                      >
                        <Bot className="w-3.5 h-3.5 text-[#0067d5]" />
                        <span className="text-[11px] font-semibold text-[#0f172a]">AI Chatbots</span>
                      </motion.div>

                      <motion.div
                        animate={{ y: [0, 5, 0] }}
                        transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute right-0 sm:right-2 top-3 flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/95 border border-slate-200/80 shadow-[0_10px_24px_-10px_rgba(15,23,42,0.18)]"
                      >
                        <Workflow className="w-3.5 h-3.5 text-[#7c3aed]" />
                        <span className="text-[11px] font-semibold text-[#0f172a]">Workflows</span>
                      </motion.div>

                      <motion.div
                        animate={{ y: [0, 4, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute left-1 sm:left-4 bottom-2 flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/95 border border-slate-200/80 shadow-[0_10px_24px_-10px_rgba(15,23,42,0.18)]"
                      >
                        <Cpu className="w-3.5 h-3.5 text-[#0284c7]" />
                        <span className="text-[11px] font-semibold text-[#0f172a]">Smart APIs</span>
                      </motion.div>

                      <motion.div
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute right-1 sm:right-4 bottom-2 flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/95 border border-slate-200/80 shadow-[0_10px_24px_-10px_rgba(15,23,42,0.18)]"
                      >
                        <Zap className="w-3.5 h-3.5 text-amber-500" />
                        <span className="text-[11px] font-semibold text-[#0f172a]">Automation</span>
                      </motion.div>

                      {/* Glowing Center AI Orb */}
                      <motion.div
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                        className="relative w-20 h-20 sm:w-22 sm:h-22 rounded-2xl bg-gradient-to-br from-[#0067d5] via-[#4f46e5] to-[#7c3aed] flex items-center justify-center shadow-[0_18px_40px_-10px_rgba(79,70,229,0.55)] ring-8 ring-white/60"
                      >
                        <Sparkles className="w-9 h-9 text-white light-keep-white" />
                      </motion.div>
                    </div>

                    {/* Clean AI task preview bar */}
                    <div className="relative mt-4 rounded-xl bg-white/92 border border-[#0067d5]/12 px-3.5 py-2.5 flex items-center justify-between gap-2 shadow-sm">
                      <div className="flex items-center gap-2 min-w-0">
                        <CheckCircle2 className="w-4 h-4 text-[#0067d5] shrink-0" />
                        <span className="text-[12px] font-medium text-[#334155] truncate">
                          AI pipeline automating inquiries, CRM &amp; follow-ups
                        </span>
                      </div>
                      <span className="shrink-0 px-2 py-0.5 rounded-md bg-[#dceaff] text-[10.5px] font-bold text-[#0067d5]">
                        24/7
                      </span>
                    </div>
                  </div>

                  {/* Updated 3 compact highlights (no removed Tech Stack stat) */}
                  <div className="mt-4 grid grid-cols-3 gap-2.5">
                    {[
                      { label: 'Core Services', value: '6 Areas' },
                      { label: 'Automation', value: 'AI Ready' },
                      { label: 'Industries', value: '7 Sectors' },
                    ].map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-xl bg-[#f4f7ff] border border-[#0067d5]/10 px-3 py-3 text-center"
                      >
                        <div className="text-[15px] font-extrabold text-[#0067d5]">
                          {stat.value}
                        </div>
                        <div className="text-[11px] font-medium text-[#475569] mt-0.5">
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      ) : (
        <section className="relative min-h-[100svh] flex flex-col justify-between pt-[76px] sm:pt-[86px] overflow-hidden bg-[#0c1218]">
          {/* Full-bleed bespoke CGI studio visual */}
          <div className="absolute inset-0 pointer-events-none select-none">
            <img
              src="/images/hero-visual.jpg"
              alt="ROCKTECH modular software architecture and AI compute platform"
              className="w-full h-full object-cover object-[72%_center] lg:object-right scale-[1.02]"
              fetchPriority="high"
            />
            {/* Subtle left scrim to guarantee crisp text contrast while keeping right visual radiant */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#090e13]/92 via-[#0e151d]/55 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#050608] via-[#050608]/55 to-transparent" />
            <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#050608]/70 to-transparent" />
          </div>

          {/* Main Hero Content */}
          <div className="relative z-10 flex-1 flex items-center max-w-[1380px] w-full mx-auto px-5 sm:px-6 lg:px-10 py-14 sm:py-20">
            <div className="max-w-[650px]">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex items-center gap-2.5 text-[15px] sm:text-[17px] font-semibold tracking-tight text-white/90 mb-4"
              >
                <span>ROCKTECH</span>
                <span className="w-1 h-1 rounded-full bg-[#38a5ff]" />
                <span className="text-slate-300 font-medium">Software & AI</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08 }}
                className="text-[2.45rem] sm:text-[3.5rem] lg:text-[4.15rem] font-extrabold leading-[1.05] tracking-[-0.03em] text-white"
              >
                Building Powerful Digital Solutions for a Smarter Future.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16 }}
                className="mt-5 text-[16px] sm:text-[18px] leading-relaxed text-slate-300 max-w-[540px]"
              >
                ROCKTECH empowers businesses with innovative software development, AI automation and
                scalable digital solutions.
              </motion.p>

              {/* Insta360-inspired signature CTA stack */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.24 }}
                className="mt-8 flex flex-col items-start gap-3.5"
              >
                <div className="flex flex-wrap items-center gap-3.5">
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-2 min-w-[228px] px-7 py-3.5 rounded-lg bg-white hover:bg-[#f8d30f] text-[#050608] text-[14.5px] font-bold tracking-tight transition-all duration-200 shadow-[0_14px_34px_rgba(0,0,0,0.38)]"
                  >
                    Get a Free Consultation
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <Link
                    to="/services"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg glass-pill hover:bg-white/[0.15] text-white text-[14.5px] font-semibold transition-all duration-200"
                  >
                    Explore Our Services
                  </Link>
                </div>

                {/* Iconic Insta360 Thumbnail Preview Button */}
                <button
                  type="button"
                  onClick={() => setIntroOpen(true)}
                  className="group relative overflow-hidden rounded-lg w-[228px] h-[54px] border border-white/25 hover:border-[#f8d30f] transition-all duration-200 shadow-lg cursor-pointer"
                  aria-label="Watch ROCKTECH overview"
                >
                  <img
                    src="/images/watch-intro-thumb.jpg"
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/38 group-hover:bg-black/25 transition-colors" />
                  <span className="relative z-10 flex items-center justify-center gap-2 text-[14px] font-bold text-white tracking-tight">
                    Watch intro
                    <Play className="w-3.5 h-3.5 fill-white text-white" />
                  </span>
                </button>
              </motion.div>
            </div>
          </div>

          {/* Bottom-centered flagship discipline headline (mirrors Insta360 hero footer line) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="relative z-10 pb-8 sm:pb-10 px-5 text-center"
          >
            <p className="text-[1.45rem] sm:text-[2.15rem] lg:text-[2.6rem] font-bold tracking-tight text-white/95">
              Flagship Software, AI & Cloud Engineering
            </p>
            <p className="mt-2 text-[12.5px] sm:text-[13.5px] uppercase tracking-[0.2em] text-slate-400">
              Web · Mobile · ERP & CRM · AI Automation · AWS DevOps
            </p>
          </motion.div>
        </section>
      )}

      {/* ============================================================
          2. ABOUT SECTION — Mission, Vision & Approach
          ============================================================ */}
      <section className="relative py-14 sm:py-20 bg-[#050608] border-t border-white/[0.06]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-6 space-y-6"
            >
              <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#38a5ff]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#f8d30f]" />
                About ROCKTECH
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.9rem] font-bold text-white leading-[1.1]">
                Your technology partner for dependable, scalable digital products.
              </h2>
              <p className="text-[15.5px] sm:text-[16.5px] leading-relaxed text-slate-300">
                ROCKTECH is a software development and IT services company focused on helping
                startups, small and medium businesses, and enterprises turn ambitious ideas into
                reliable digital platforms. We combine thoughtful product design, solid engineering
                fundamentals, and practical AI automation to deliver measurable impact.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-5 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                  <h3 className="text-[14px] font-bold uppercase tracking-wider text-[#f8d30f] mb-2">
                    Our Mission
                  </h3>
                  <p className="text-[14px] leading-relaxed text-slate-400">
                    To engineer secure, intuitive, and scalable software that simplifies operations
                    and accelerates business growth.
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                  <h3 className="text-[14px] font-bold uppercase tracking-wider text-[#38a5ff] mb-2">
                    Our Vision
                  </h3>
                  <p className="text-[14px] leading-relaxed text-slate-400">
                    To be the trusted engineering partner businesses rely on to modernize systems,
                    adopt AI confidently, and lead in a digital economy.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-white hover:text-[#f8d30f] transition-colors group"
                >
                  Learn more about our approach
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>

            {/* Right visual showcase card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0d131b] shadow-2xl">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src="/images/solution-ai.jpg"
                    alt="ROCKTECH modern engineering architecture and AI core"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 sm:p-7 bg-gradient-to-t from-[#090d12] to-[#0d131b] border-t border-white/[0.07]">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <div className="text-[12px] uppercase tracking-[0.16em] text-[#38a5ff] font-semibold">
                        Engineering Standard
                      </div>
                      <div className="text-[17px] font-bold text-white mt-0.5">
                        Clean code · Secure APIs · Built to scale
                      </div>
                    </div>
                    <img
                      src={isLight ? SITE_CONFIG.logoBlue : SITE_CONFIG.logoWhite}
                      alt="ROCKTECH"
                      className="h-12 w-auto opacity-95"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================================
          3. SERVICES SECTION — Horizontal Auto-Scroll Carousel
          ============================================================ */}
      <section className="relative py-14 sm:py-20 bg-[#080b10] border-t border-white/[0.06] overflow-hidden">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-6">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#38a5ff] mb-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#f8d30f]" />
                Our Services
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white leading-[1.1]">
                End-to-end software capabilities under one roof.
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-[14px] font-semibold text-white transition-colors self-start md:self-auto"
            >
              View All Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <AutoScrollRow
          label="Services"
          durationSeconds={40}
          fadeTone="secondary"
          itemClassName="w-[290px] sm:w-[335px] lg:w-[360px]"
        >
          {SERVICE_CATEGORIES.map((service) => (
            <article
              key={service.id}
              className="group glass-card rounded-2xl overflow-hidden flex flex-col h-full"
            >
              <div className="relative h-40 overflow-hidden bg-[#0e151d]">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d131a] via-[#0d131a]/35 to-transparent service-card-scrim" />
                <div className="absolute top-3.5 left-3.5 w-9 h-9 rounded-lg bg-[#050608]/80 border border-white/15 backdrop-blur-md flex items-center justify-center text-[#f8d30f] on-dark-surface">
                  <DynamicIcon name={service.iconName} className="w-4 h-4" />
                </div>
              </div>

              <div className="p-5 flex flex-col flex-1">
                <h3 className="text-[1.15rem] font-bold text-white mb-2 group-hover:text-[#f8d30f] transition-colors">
                  {service.title}
                </h3>
                <p className="text-[13.5px] leading-relaxed text-slate-400 mb-4 line-clamp-2">
                  {service.summary}
                </p>
                <ul className="space-y-1.5 mb-5 flex-1">
                  {service.items.slice(0, 3).map((item) => (
                    <li key={item} className="flex items-center gap-2 text-[12.5px] text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#38a5ff] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/services#${service.id}`}
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-white hover:text-[#f8d30f] transition-colors mt-auto pt-3 border-t border-white/[0.07]"
                >
                  Learn More
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </AutoScrollRow>
      </section>

      {/* ============================================================
          4. WHY CHOOSE ROCKTECH? — Compact Auto-Scroll Strip
          ============================================================ */}
      <section className="relative py-14 sm:py-20 bg-[#050608] border-t border-white/[0.06] overflow-hidden">
        <div className="absolute inset-0 studio-grid opacity-35 pointer-events-none" />
        <div className="relative max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-10">
          <div className="max-w-2xl mb-6">
            <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#38a5ff] mb-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f8d30f]" />
              Why Choose ROCKTECH?
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white leading-[1.1]">
              Precision engineering designed around your business goals.
            </h2>
          </div>
        </div>

        <div className="relative">
          <AutoScrollRow
            label="Why Choose ROCKTECH"
            durationSeconds={36}
            reverse
            fadeTone="primary"
            itemClassName="w-[270px] sm:w-[310px] lg:w-[330px]"
          >
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-2xl bg-[#0c1118]/90 border border-white/[0.08] hover:border-[#38a5ff]/40 transition-colors group h-full flex flex-col"
              >
                <div className="w-10 h-10 rounded-xl bg-[#006bc6]/18 border border-[#38a5ff]/25 flex items-center justify-center text-[#38a5ff] group-hover:bg-[#f8d30f] group-hover:text-[#050608] group-hover:border-[#f8d30f] transition-all mb-4">
                  <DynamicIcon name={item.iconName} className="w-5 h-5" />
                </div>
                <h3 className="text-[1.06rem] font-bold text-white mb-1.5">
                  {item.title}
                </h3>
                <p className="text-[13.5px] leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}
          </AutoScrollRow>
        </div>
      </section>

      {/* ============================================================
          5. PORTFOLIO / PROJECTS SHOWCASE — Horizontal Auto-Scroll
          ============================================================ */}
      <section className="relative py-14 sm:py-20 bg-[#080c12] border-t border-white/[0.06] overflow-hidden">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-6">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#38a5ff] mb-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#f8d30f]" />
                Portfolio & Solution Blueprints
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white leading-[1.1]">
                Built for real-world scale and operational clarity.
              </h2>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-[14px] font-semibold text-white transition-colors self-start md:self-auto"
            >
              Explore All Projects
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <AutoScrollRow
          label="Portfolio"
          durationSeconds={44}
          fadeTone="secondary"
          itemClassName="w-[290px] sm:w-[340px] lg:w-[375px]"
        >
          {PORTFOLIO_PROJECTS.map((project) => (
            <article
              key={project.id}
              onClick={() => setActiveProject(project)}
              className="group glass-card rounded-2xl overflow-hidden flex flex-col cursor-pointer h-full"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#0e141c]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b1016] via-transparent to-transparent project-card-scrim" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/65 backdrop-blur-md border border-white/15 text-[11px] font-semibold text-[#f8d30f] on-dark-surface light-keep-white">
                  {project.category}
                </span>
              </div>

              <div className="p-5 flex flex-col flex-1">
                <h3 className="text-[1.12rem] font-bold text-white mb-1.5 group-hover:text-[#38a5ff] transition-colors">
                  {project.title}
                </h3>
                <p className="text-[13px] leading-relaxed text-slate-400 mb-3.5 flex-1 line-clamp-2">
                  {project.subtitle}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-3.5">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-md bg-white/[0.06] text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-white group-hover:text-[#f8d30f] transition-colors pt-2.5 border-t border-white/[0.07]">
                  Inspect Architecture
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </article>
          ))}
        </AutoScrollRow>
      </section>

      {/* ============================================================
          6. INDUSTRIES WE SERVE — Horizontal Auto-Scroll
          ============================================================ */}
      <section className="relative py-14 sm:py-20 bg-[#050608] border-t border-white/[0.06] overflow-hidden">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-6">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#38a5ff] mb-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#f8d30f]" />
                Industries We Serve
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white leading-[1.1]">
                Tailored software across high-impact sectors.
              </h2>
            </div>
            <Link
              to="/industries"
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-white hover:text-[#f8d30f] transition-colors"
            >
              Explore industry solutions
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <AutoScrollRow
          label="Industries"
          durationSeconds={38}
          reverse
          fadeTone="primary"
          itemClassName="w-[270px] sm:w-[305px] lg:w-[330px]"
        >
          {[
            ...INDUSTRIES.map((industry, idx) => (
              <Link
                key={industry.id}
                to={`/industries#${industry.id}`}
                style={{ backgroundImage: industry.gradient }}
                className="on-dark-surface relative overflow-hidden p-5 sm:p-6 rounded-[24px] border border-white/20 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:-translate-y-1 group flex flex-col justify-between h-full"
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-10 -right-10 w-32 h-32 rounded-full blur-2xl ${industry.glow}`}
                />
                <div className="relative z-10">
                  <div className="flex items-center justify-end mb-4">
                    <span className="px-2 py-0.5 rounded-full bg-white/18 border border-white/25 text-[10.5px] font-bold text-white light-keep-white">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="text-[1.15rem] font-extrabold text-white light-keep-white mb-1.5">
                    {industry.name}
                  </h3>
                  <p className="text-[13px] leading-relaxed text-white/85 light-keep-white line-clamp-3">
                    {industry.summary}
                  </p>
                </div>
                <span className="relative z-10 mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-bold text-white light-keep-white">
                  Explore capabilities
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            )),
            <Link
              key="custom-sector"
              to="/contact"
              style={{ backgroundImage: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 55%, #0284c7 100%)' }}
              className="on-dark-surface relative overflow-hidden p-5 sm:p-6 rounded-[24px] border border-white/20 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:-translate-y-1 flex flex-col justify-between group h-full"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -right-10 w-32 h-32 rounded-full blur-2xl bg-sky-300/30"
              />
              <div className="relative z-10">
                <div className="flex items-center justify-end mb-4">
                  <span className="px-2 py-0.5 rounded-full bg-white/18 border border-white/25 text-[10.5px] font-bold text-white light-keep-white">
                    08
                  </span>
                </div>
                <h3 className="text-[1.15rem] font-extrabold text-white light-keep-white mb-1.5">
                  Don&apos;t see your sector?
                </h3>
                <p className="text-[13px] leading-relaxed text-white/85 light-keep-white">
                  Our custom architecture adapts to specialized operations and emerging markets.
                </p>
              </div>
              <span className="relative z-10 mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-bold text-white light-keep-white">
                Discuss your requirements
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>,
          ]}
        </AutoScrollRow>
      </section>

      {/* ============================================================
          7. TESTIMONIALS — Honest PRD Implementation (No Fake Reviews)
          ============================================================ */}
      <section className="relative py-14 sm:py-16 bg-[#080c12] border-t border-white/[0.06]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-10">
          <div className="rounded-3xl p-8 sm:p-12 bg-gradient-to-br from-[#0e151f] to-[#080b10] border border-white/[0.09] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-4">
              <div className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#38a5ff]">
                <MessageSquareQuote className="w-4 h-4 text-[#f8d30f]" />
                Client Testimonials
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Verified client stories, published as partnerships ship.
              </h2>
              <p className="text-[15px] leading-relaxed text-slate-400">
                We believe credibility should be earned, never fabricated. Genuine client feedback,
                verified reviews, and measurable outcome snapshots are published here directly from
                real ROCKTECH engagements as they go live.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <div className="px-5 py-3.5 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-[#38a5ff] shrink-0" />
                <div className="text-[13px]">
                  <div className="font-semibold text-white">100% Authentic</div>
                  <div className="text-slate-400">Zero synthetic reviews</div>
                </div>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-[#f8d30f] text-[#050608] text-[14px] font-bold transition-colors"
              >
                Partner With Us
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          9. FINAL CTA — Signature Launch Close
          ============================================================ */}
      <section className="relative py-16 sm:py-24 hero-volumetric border-t border-white/[0.08] overflow-hidden">
        <div className="absolute inset-0 studio-grid opacity-45 pointer-events-none" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[340px] rounded-full bg-[#006bc6]/22 blur-[120px] pointer-events-none" />
        {isLight && (
          <div aria-hidden="true" className="pointer-events-none select-none">
            <div className="absolute -left-8 top-12 w-16 h-16 sm:w-24 sm:h-24 rounded-full light-orb-emerald animate-float-orb opacity-90" />
            <div className="absolute -right-6 bottom-10 w-14 h-14 sm:w-24 sm:h-24 rounded-full light-orb-rose animate-float-orb-slow opacity-90" />
            <div className="absolute right-[18%] top-10 w-6 h-6 rounded-full bg-[#fcd34d]/70" />
          </div>
        )}

        <div className="relative max-w-4xl mx-auto px-5 sm:px-6 text-center">
          <span className="inline-block px-3.5 py-1 rounded-full bg-white/[0.08] border border-white/15 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#38a5ff] mb-6">
            {SITE_CONFIG.tagline}
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-white tracking-tight leading-[1.08]">
            Have an Idea? Let&apos;s Build It Together.
          </h2>
          <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Share your goals, timeline, and vision. Our team will follow up with a practical
            technical roadmap and clear project proposal.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-[#f8d30f] hover:bg-[#ffe138] text-[#050608] text-[15px] font-bold transition-all shadow-[0_0_32px_rgba(248,211,15,0.28)]"
            >
              Start Your Project
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/portfolio"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-lg glass-pill hover:bg-white/[0.15] text-white text-[15px] font-semibold transition-colors"
            >
              Explore Our Work
            </Link>
          </div>
        </div>
      </section>

      <WatchIntroModal open={introOpen} onClose={() => setIntroOpen(false)} />
      <ProjectDetailModal project={activeProject} onClose={() => setActiveProject(null)} />
    </div>
  );
}

