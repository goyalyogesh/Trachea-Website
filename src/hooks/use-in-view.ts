import { useEffect, useRef, useState } from 'react';

/**
 * Drives scroll-triggered animation without hiding content from search engines or
 * visitors without scripts: `idle` (the default, everything visible) becomes `armed`
 * (starting pose) once the page is running and the element is waiting, then `shown`
 * (animation plays, once) when it scrolls into view. Stays `idle` when the visitor
 * has asked for reduced motion.
 */
export function useInView<T extends Element>(threshold = 0.35) {
  const ref = useRef<T>(null);
  const [state, setState] = useState<'idle' | 'armed' | 'shown'>('idle');

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    setState('armed');
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setState('shown');
        observer.disconnect();
      }
    }, { threshold });
    observer.observe(element);

    return () => observer.disconnect();
  }, [threshold]);

  return { ref, state };
}
