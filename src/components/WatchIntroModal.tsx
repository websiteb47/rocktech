import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Layers, Sparkles, ShieldCheck, Rocket, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface WatchIntroModalProps {
  open: boolean;
  onClose: () => void;
}

const PILLARS = [
  {
    step: '01',
    title: 'Discover & Architect',
    text: 'We align product goals, user journeys, security requirements, and scalable system architecture before writing line one.',
    icon: Layers,
  },
  {
    step: '02',
    title: 'Build with Modern Tech',
    text: 'Full-stack delivery across React, Node.js, Python, Java, PostgreSQL, Docker, AWS, and AI automation pipelines.',
    icon: Sparkles,
  },
  {
    step: '03',
    title: 'Validate & Harden',
    text: 'End-to-end QA, responsive testing, input validation, Core Web Vitals optimization, and HTTPS security hardening.',
    icon: ShieldCheck,
  },
  {
    step: '04',
    title: 'Launch & Scale Together',
    text: 'Zero-downtime deployment, monitoring, documentation, and dependable post-launch evolution as your business grows.',
    icon: Rocket,
  },
];

export function WatchIntroModal({ open, onClose }: WatchIntroModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Inside ROCKTECH Overview"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-2xl overflow-hidden bg-[#0c1118] border border-white/15 shadow-2xl"
          >
            {/* Visual Banner */}
            <div className="relative h-48 sm:h-64 overflow-hidden">
              <img
                src="/images/watch-intro-thumb.jpg"
                alt="ROCKTECH engineering showcase"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c1118] via-[#0c1118]/50 to-transparent" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close overview modal"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-5 left-6 right-6 on-dark-surface">
                <span className="inline-block px-3 py-1 rounded-full bg-[#f8d30f] text-[#050608] text-[11px] font-bold uppercase tracking-wider mb-2.5">
                  How We Engineer
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-white">
                  ROCKTECH – Engineering Technology. Empowering Business.
                </h3>
              </div>
            </div>

            {/* Process Pillars */}
            <div className="p-6 sm:p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {PILLARS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.step}
                      className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08]"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[12px] font-bold text-[#38a5ff]">
                          PHASE {item.step}
                        </span>
                        <Icon className="w-4 h-4 text-[#f8d30f]" />
                      </div>
                      <h4 className="text-[15.5px] font-semibold text-white mb-1">
                        {item.title}
                      </h4>
                      <p className="text-[13px] leading-relaxed text-slate-400">
                        {item.text}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 pt-5 border-t border-white/[0.08]">
                <p className="text-[13px] text-slate-400">
                  Have an idea or legacy platform ready for modernization?
                </p>
                <Link
                  to="/contact"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#f8d30f] hover:bg-[#ffe138] text-[#050608] text-[13.5px] font-bold transition-colors shrink-0"
                >
                  Book Free Consultation
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

