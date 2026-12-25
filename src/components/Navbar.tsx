import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteData';
import { useTheme } from '../context/ThemeContext';
import { scrollPageToTop } from './ScrollToTop';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Industries', to: '/industries' },
  { label: 'About', to: '/about' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === 'light';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isLight
          ? scrolled
            ? 'glass-nav py-0'
            : 'bg-white/85 border-b border-slate-900/[0.06] backdrop-blur-md'
          : scrolled
            ? 'glass-nav py-0'
            : 'bg-[#050608]/95 border-b border-white/[0.06] backdrop-blur-md'
      }`}
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 h-[76px] sm:h-[86px] flex items-center justify-between gap-4">
        {/* Left: Authentic ROCKTECH transparent logo (blue on light, white on dark) */}
        <Link
          to="/"
          onClick={() => {
            setMobileOpen(false);
            scrollPageToTop();
          }}
          className="flex items-center shrink-0 focus:outline-none group"
          aria-label="ROCKTECH Home"
        >
          <img
            src={isLight ? SITE_CONFIG.logoBlue : SITE_CONFIG.logoWhite}
            alt="ROCKTECH – Engineering Technology. Empowering Business."
            className="h-12 sm:h-14 lg:h-[62px] w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </Link>

        {/* Center: Clean navigation links */}
        <nav
          className="hidden lg:flex items-center gap-1 xl:gap-2"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => scrollPageToTop()}
              className={({ isActive }) =>
                `px-3.5 py-2 text-[13.5px] font-medium rounded-md transition-colors ${
                  isLight
                    ? isActive
                      ? 'text-[#0067d5] bg-[#edf4ff]'
                      : 'text-slate-700 hover:text-[#0067d5]'
                    : isActive
                      ? 'text-white bg-white/[0.08]'
                      : 'text-slate-300 hover:text-white'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Right: Dark/Light toggle + CTA button + Mobile toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
            title={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
            className={`inline-flex items-center gap-2 px-3 py-2 rounded-full border text-[12.5px] font-semibold transition-all duration-200 cursor-pointer ${
              isLight
                ? 'bg-[#edf3ff] hover:bg-[#dce9ff] border-[#0067d5]/20 text-[#0054b0]'
                : 'bg-white/[0.08] hover:bg-white/[0.15] border-white/12 text-slate-200'
            }`}
          >
            {isLight ? (
              <>
                <Moon className="w-4 h-4" />
                <span className="hidden sm:inline">Dark</span>
              </>
            ) : (
              <>
                <Sun className="w-4 h-4 text-[#f8d30f]" />
                <span className="hidden sm:inline">Light</span>
              </>
            )}
          </button>

          <Link
            to="/contact"
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2 text-[13px] font-bold tracking-tight transition-all duration-200 shadow-sm ${
              isLight
                ? 'rounded-full bg-[#0067d5] hover:bg-[#0054b0] text-white light-keep-white shadow-[0_6px_18px_rgba(0,103,213,0.28)]'
                : 'rounded-md bg-[#f8d30f] hover:bg-[#ffe138] text-[#050608] hover:shadow-[0_0_24px_rgba(248,211,15,0.35)]'
            }`}
          >
            Get a Quote
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border transition-colors ${
              isLight
                ? 'bg-[#f1f5ff] border-slate-200 text-slate-800 hover:bg-[#e4ecff]'
                : 'bg-white/[0.08] border-white/10 text-white hover:bg-white/[0.14]'
            }`}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24 }}
            className={`lg:hidden overflow-hidden border-b backdrop-blur-xl ${
              isLight
                ? 'bg-white/98 border-slate-200'
                : 'bg-[#090c11]/98 border-white/10'
            }`}
          >
            <div className="px-5 py-5 space-y-2">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => {
                    setMobileOpen(false);
                    scrollPageToTop();
                    window.requestAnimationFrame(() => scrollPageToTop());
                  }}
                  className={`block px-3.5 py-2.5 rounded-lg text-[15px] font-medium transition-colors ${
                    isLight
                      ? pathname === link.to
                        ? 'bg-[#edf4ff] text-[#0067d5]'
                        : 'text-slate-700 hover:bg-slate-100'
                      : pathname === link.to
                        ? 'bg-white/[0.1] text-[#f8d30f]'
                        : 'text-slate-200 hover:bg-white/[0.06]'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className={`pt-3 border-t ${isLight ? 'border-slate-200' : 'border-white/10'}`}>
                <Link
                  to="/contact"
                  onClick={() => {
                    setMobileOpen(false);
                    scrollPageToTop();
                    window.requestAnimationFrame(() => scrollPageToTop());
                  }}
                  className={`flex items-center justify-center w-full py-3 text-[14px] font-bold ${
                    isLight
                      ? 'rounded-full bg-[#0067d5] hover:bg-[#0054b0] text-white light-keep-white'
                      : 'rounded-lg bg-[#f8d30f] hover:bg-[#ffe138] text-[#050608]'
                  }`}
                >
                  Get a Free Consultation
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
