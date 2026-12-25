import { useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

type OrbPalette = {
  primary: string;
  secondary: string;
  accent: string;
};

const ROUTE_PALETTES: Record<string, OrbPalette> = {
  '/services': {
    primary: 'light-orb-blue',
    secondary: 'light-orb-cyan',
    accent: 'bg-[#7dd3fc]/65',
  },
  '/solutions': {
    primary: 'light-orb-emerald',
    secondary: 'light-orb-teal',
    accent: 'bg-[#6ee7b7]/65',
  },
  '/portfolio': {
    primary: 'light-orb-rose',
    secondary: 'light-orb-coral',
    accent: 'bg-[#f9a8d4]/70',
  },
  '/industries': {
    primary: 'light-orb-amber',
    secondary: 'light-orb-orange',
    accent: 'bg-[#fcd34d]/65',
  },
  '/about': {
    primary: 'light-orb-orchid',
    secondary: 'light-orb-pink',
    accent: 'bg-[#d8b4fe]/70',
  },
  '/contact': {
    primary: 'light-orb-teal',
    secondary: 'light-orb-indigo',
    accent: 'bg-[#5eead4]/65',
  },
  '/privacy-policy': {
    primary: 'light-orb-slate',
    secondary: 'light-orb-secondary',
    accent: 'bg-[#cbd5e1]/80',
  },
  '/terms-and-conditions': {
    primary: 'light-orb-indigo',
    secondary: 'light-orb-slate',
    accent: 'bg-[#a5b4fc]/70',
  },
};

const DEFAULT_PALETTE: OrbPalette = {
  primary: 'light-orb-primary',
  secondary: 'light-orb-secondary',
  accent: 'bg-[#c4b5fd]/65',
};

export function PageOrbs() {
  const { theme } = useTheme();
  const { pathname } = useLocation();

  if (theme !== 'light') return null;

  const palette = ROUTE_PALETTES[pathname] || DEFAULT_PALETTE;

  return (
    <div aria-hidden="true" className="pointer-events-none select-none absolute inset-0 overflow-hidden">
      {/* Left primary glossy 3D orb */}
      <div
        className={`absolute -left-7 top-20 sm:-left-10 sm:top-[22%] w-16 h-16 sm:w-28 sm:h-28 lg:w-36 lg:h-36 rounded-full animate-float-orb ${palette.primary}`}
      />
      {/* Right secondary glossy 3D orb */}
      <div
        className={`absolute -right-5 bottom-8 sm:right-[7%] sm:bottom-[14%] w-14 h-14 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-full opacity-90 animate-float-orb-slow ${palette.secondary}`}
      />
      {/* Small upper-right translucent floating accent ball */}
      <div
        className={`absolute right-[12%] top-24 sm:right-[22%] sm:top-[22%] w-5 h-5 sm:w-8 sm:h-8 rounded-full blur-[0.5px] ${palette.accent}`}
      />
      {/* Extra subtle lower-left dot on tablet/desktop for depth */}
      <div
        className={`hidden sm:block absolute left-[18%] bottom-6 w-5 h-5 rounded-full opacity-60 ${palette.accent}`}
      />
    </div>
  );
}

