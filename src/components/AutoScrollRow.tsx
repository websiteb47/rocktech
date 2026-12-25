import { useRef, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

interface AutoScrollRowProps {
  children: ReactNode[];
  /** Animation duration in seconds for one full loop */
  durationSeconds?: number;
  /** Scroll direction */
  reverse?: boolean;
  /** Card width Tailwind classes */
  itemClassName?: string;
  /** Surface color token for edge fade masks */
  fadeTone?: 'primary' | 'secondary';
  /** Accessible label for the carousel */
  label: string;
}

export function AutoScrollRow({
  children,
  durationSeconds = 38,
  reverse = false,
  itemClassName = 'w-[290px] sm:w-[340px] lg:w-[370px]',
  fadeTone = 'secondary',
  label,
}: AutoScrollRowProps) {
  const [paused, setPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);

  const nudge = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    setPaused(true);
    el.scrollBy({ left: direction * 340, behavior: 'smooth' });
  };

  return (
    <div
      className="relative group/row"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
    >
      {/* Subtle compact controls positioned top-right */}
      <div className="flex items-center justify-end gap-2 mb-4 px-5 sm:px-6 lg:px-10 max-w-[1380px] mx-auto">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? `Resume ${label} auto-scroll` : `Pause ${label} auto-scroll`}
          title={paused ? 'Resume auto-scroll' : 'Pause auto-scroll'}
          className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
        >
          {paused ? <Play className="w-3.5 h-3.5 fill-current ml-0.5" /> : <Pause className="w-3.5 h-3.5" />}
        </button>
        <button
          type="button"
          onClick={() => nudge(-1)}
          aria-label={`Scroll ${label} left`}
          className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => nudge(1)}
          aria-label={`Scroll ${label} right`}
          className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Edge fade masks (auto-adapt to Dark & Light themes) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute left-0 bottom-0 top-12 w-8 sm:w-20 z-10 ${
          fadeTone === 'primary' ? 'marquee-fade-left-primary' : 'marquee-fade-left-secondary'
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute right-0 bottom-0 top-12 w-8 sm:w-20 z-10 ${
          fadeTone === 'primary' ? 'marquee-fade-right-primary' : 'marquee-fade-right-secondary'
        }`}
      />

      {/* Horizontal scrolling track */}
      <div
        ref={scrollerRef}
        className="overflow-x-auto no-scrollbar py-2"
      >
        <div
          ref={trackRef}
          className={`flex w-max ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}
          style={{
            animationDuration: `${durationSeconds}s`,
            animationPlayState: paused ? 'paused' : 'running',
          }}
        >
          {/* Set 1 */}
          <div className="flex gap-5 pr-5">
            {children.map((child, idx) => (
              <div key={`a-${idx}`} className={`shrink-0 flex flex-col ${itemClassName}`}>
                {child}
              </div>
            ))}
          </div>
          {/* Set 2 (seamless loop clone) */}
          <div className="flex gap-5 pr-5" aria-hidden="true">
            {children.map((child, idx) => (
              <div key={`b-${idx}`} className={`shrink-0 flex flex-col ${itemClassName}`}>
                {child}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

