import { motion } from 'framer-motion';
import { PageOrbs } from './PageOrbs';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  children?: React.ReactNode;
}

export function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="relative pt-36 pb-16 sm:pt-40 sm:pb-20 hero-volumetric overflow-hidden border-b border-white/[0.08]">
      <div className="absolute inset-0 studio-grid opacity-50 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[520px] h-[380px] rounded-full bg-[#006bc6]/18 blur-[120px] pointer-events-none" />
      <PageOrbs />

      <div className="relative max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#38a5ff] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#f8d30f]" />
            {eyebrow}
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-white leading-[1.08] mb-5">
            {title}
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            {description}
          </p>
          {children && <div className="mt-8 flex flex-wrap gap-3.5">{children}</div>}
        </motion.div>
      </div>
    </section>
  );
}

