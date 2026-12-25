import { Link } from 'react-router-dom';
import { Mail, Phone, MessageCircle, ArrowUpRight, MapPin } from 'lucide-react';
import { SERVICE_CATEGORIES, SITE_CONFIG } from '../data/siteData';
import { useTheme } from '../context/ThemeContext';

export function Footer() {
  const year = new Date().getFullYear();
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
    'Hello ROCKTECH, I would like to discuss a software project.'
  )}`;

  return (
    <footer className="bg-[#050608] border-t border-white/[0.08] text-slate-300">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block" aria-label="ROCKTECH Home">
              <img
                src={isLight ? SITE_CONFIG.logoBlue : SITE_CONFIG.logoWhite}
                alt="ROCKTECH logo"
                className="h-16 sm:h-[72px] w-auto object-contain"
                loading="lazy"
              />
            </Link>
            <p className="text-[14.5px] leading-relaxed text-slate-400 max-w-sm">
              {SITE_CONFIG.tagline} We partner with startups, growing businesses, and enterprises to
              architect modern software, AI automation, and scalable cloud systems.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] text-[13px] text-slate-200 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#38a5ff]" />
                {SITE_CONFIG.email}
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/[0.05] hover:bg-[#25D366]/15 border border-white/[0.08] hover:border-[#25D366]/40 text-[13px] text-slate-200 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white">
              Company
            </h3>
            <ul className="space-y-2.5 text-[14px]">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Our Solutions', to: '/solutions' },
                { label: 'Portfolio / Projects', to: '/portfolio' },
                { label: 'Industries We Serve', to: '/industries' },
                { label: 'Contact Us', to: '/contact' },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white">
              Services
            </h3>
            <ul className="space-y-2.5 text-[14px]">
              {SERVICE_CATEGORIES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="text-slate-400 hover:text-white transition-colors inline-flex items-center gap-1.5 group"
                  >
                    <span>{service.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#f8d30f]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white">
              Start a Conversation
            </h3>
            <ul className="space-y-3 text-[14px] text-slate-400">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#38a5ff] mt-0.5 shrink-0" />
                <a href={`tel:${SITE_CONFIG.phone.replace(/[^\d+]/g, '')}`} className="hover:text-white transition-colors">
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#38a5ff] mt-0.5 shrink-0" />
                <span>{SITE_CONFIG.officeAddress}</span>
              </li>
            </ul>

            <div className="pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#f8d30f] hover:bg-[#ffe138] text-[#050608] text-[13.5px] font-bold transition-colors w-full sm:w-auto"
              >
                Start Your Project
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-7 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-slate-500">
          <p>© {year} {SITE_CONFIG.brandName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-slate-200 transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-slate-200 transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

