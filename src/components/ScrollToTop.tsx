import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function scrollPageToTop() {
  // Use instant scroll behavior and reset scrollingElement/root/body scrollTop
  // so CSS `scroll-behavior: smooth` never cancels or delays mobile route resets.
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  if (document.scrollingElement) {
    document.scrollingElement.scrollTop = 0;
  }
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

export function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }

    scrollPageToTop();
    // Second pass on the next frame catches mobile drawer height-collapse layout shifts.
    const raf = window.requestAnimationFrame(() => {
      scrollPageToTop();
    });

    return () => window.cancelAnimationFrame(raf);
  }, [pathname, hash]);

  return null;
}
