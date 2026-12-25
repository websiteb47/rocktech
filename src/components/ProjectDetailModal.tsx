import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';
import type { ProjectItem } from '../data/siteData';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0c1118] border border-white/15 shadow-2xl"
          >
            <div className="relative h-56 sm:h-72 overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c1118] via-[#0c1118]/30 to-transparent" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/65 hover:bg-black/85 border border-white/15 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-5 left-6 right-6 on-dark-surface">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="px-2.5 py-1 rounded-md bg-[#f8d30f] text-[#050608] text-[11px] font-bold uppercase tracking-wider">
                    {project.category}
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-white/12 text-white text-[11px] font-medium">
                    {project.status}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white">{project.title}</h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <p className="text-[15px] leading-relaxed text-slate-300">{project.description}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                  <h4 className="text-[12px] font-bold uppercase tracking-wider text-[#38a5ff] mb-2">
                    Business Challenge
                  </h4>
                  <p className="text-[13.5px] leading-relaxed text-slate-400">
                    {project.challenge}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                  <h4 className="text-[12px] font-bold uppercase tracking-wider text-[#f8d30f] mb-2">
                    Engineering Solution
                  </h4>
                  <p className="text-[13.5px] leading-relaxed text-slate-400">
                    {project.solution}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-[12px] font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Key Outcomes & Architecture Highlights
                </h4>
                <ul className="space-y-2">
                  {project.impact.map((point) => (
                    <li key={point} className="flex items-center gap-2.5 text-[14px] text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-[#38a5ff] shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-[12px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-md bg-white/[0.07] border border-white/10 text-[12.5px] font-medium text-white"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-[13px] text-slate-400">
                  Want a tailored version of this architecture for your organization?
                </p>
                <Link
                  to="/contact"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#f8d30f] hover:bg-[#ffe138] text-[#050608] text-[13.5px] font-bold shrink-0"
                >
                  Request Similar Build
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

