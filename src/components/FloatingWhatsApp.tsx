import { SITE_CONFIG } from '../data/siteData';
import { useTheme } from '../context/ThemeContext';

export function FloatingWhatsApp() {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
    'Hello ROCKTECH, I would like to request a free consultation.'
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ROCKTECH on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 group flex items-center gap-3"
    >
      <span
        className={`hidden sm:block opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 px-3.5 py-1.5 rounded-full text-[12.5px] font-semibold shadow-xl whitespace-nowrap ${
          isLight
            ? 'bg-white border border-slate-200 text-slate-800'
            : 'bg-[#0e1319]/95 border border-white/15 text-white'
        }`}
      >
        Chat on WhatsApp
      </span>

      <span className="relative flex items-center justify-center w-14 h-14">
        {/* Expanding dual sonar ripple waves */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366]/60 whatsapp-wave pointer-events-none"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366]/45 whatsapp-wave-delay pointer-events-none"
        />

        {/* Authentic WhatsApp green circle button */}
        <span className="relative w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1ebe5a] text-white light-keep-white flex items-center justify-center shadow-[0_10px_28px_rgba(37,211,102,0.48)] transition-transform duration-200 group-hover:scale-105">
          <svg
            viewBox="0 0 32 32"
            className="w-7 h-7 fill-current"
            aria-hidden="true"
          >
            <path d="M16.01 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.1 28.8l6.58-1.73a12.74 12.74 0 0 0 6.33 1.68h.01c7.06 0 12.79-5.73 12.79-12.8 0-3.42-1.33-6.63-3.75-9.05a12.72 12.72 0 0 0-9.05-3.7zm0 23.38h-.01a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-3.9 1.02 1.04-3.8-.25-.39a10.56 10.56 0 0 1-1.62-5.65c0-5.85 4.76-10.61 10.61-10.61 2.83 0 5.49 1.1 7.49 3.11a10.53 10.53 0 0 1 3.11 7.5c0 5.85-4.76 10.53-10.68 10.53zm5.82-7.93c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.58-.95-.85-1.59-1.89-1.78-2.21-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55l-.61-.01c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.09 1.3 3.3.16.21 2.25 3.44 5.45 4.82.76.33 1.36.52 1.82.67.76.24 1.46.21 2.01.13.61-.09 1.89-.77 2.15-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37z" />
          </svg>
        </span>
      </span>
    </a>
  );
}
