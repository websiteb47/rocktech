import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { SERVICE_CATEGORIES } from '../data/siteData';
import { DynamicIcon } from '../components/Icons';
import { usePageSeo } from '../hooks/usePageSeo';

export function ServicesPage() {
  usePageSeo({
    title: 'Services | ROCKTECH Software Development & AI Solutions',
    description:
      'Explore ROCKTECH services: Web Development, Mobile App Development, Custom Software (ERP/CRM/School), AI & Automation, Cloud & DevOps, and Digital Solutions.',
    path: '/services',
  });

  return (
    <div className="bg-[#050608] text-white">
      <PageHero
        eyebrow="Services"
        title="Software engineering built for every stage of growth."
        description="From high-converting web platforms and mobile apps to custom ERP systems, AI automation, and resilient AWS cloud infrastructure."
      >
        <div className="flex flex-wrap gap-2">
          {SERVICE_CATEGORIES.map((service) => (
            <a
              key={service.id}
              href={`#${service.id}`}
              className="px-4 py-2 rounded-lg bg-white/[0.07] hover:bg-[#f8d30f] hover:text-[#050608] border border-white/10 text-[13px] font-semibold text-white transition-colors"
            >
              {service.shortTitle}
            </a>
          ))}
        </div>
      </PageHero>

      <section className="py-16 sm:py-24 max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-10 space-y-20 sm:space-y-28">
        {SERVICE_CATEGORIES.map((service, idx) => {
          const reversed = idx % 2 === 1;
          return (
            <motion.article
              key={service.id}
              id={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5 }}
              className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
            >
              <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}>
                <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0d141d] shadow-2xl">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="absolute top-4 left-4 w-10 h-10 rounded-lg bg-[#050608]/80 border border-white/15 backdrop-blur-md flex items-center justify-center on-dark-surface">
                    <DynamicIcon name={service.iconName} className="w-5 h-5 text-[#f8d30f]" />
                  </div>
                </div>
              </div>

              <div className={`lg:col-span-6 space-y-6 ${reversed ? 'lg:order-1' : ''}`}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                  {service.title}
                </h2>
                <p className="text-[15.5px] leading-relaxed text-slate-300">
                  {service.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                  <div>
                    <h3 className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#38a5ff] mb-3">
                      Core Offerings
                    </h3>
                    <ul className="space-y-2.5">
                      {service.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-[14px] text-slate-200">
                          <CheckCircle2 className="w-4 h-4 text-[#f8d30f] mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-[12px] font-bold uppercase tracking-[0.14em] text-slate-400 mb-3">
                      Key Deliverables
                    </h3>
                    <ul className="space-y-2.5">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-[14px] text-slate-400">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#38a5ff] mt-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-3">
                  <Link
                    to={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#f8d30f] hover:bg-[#ffe138] text-[#050608] text-[14px] font-bold transition-colors"
                  >
                    Request Quote for {service.shortTitle}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.article>
          );
        })}
      </section>
    </div>
  );
}

