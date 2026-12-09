'use client';

import { useEffect, useRef, useState } from 'react';

interface LazyAutoplayVideoProps {
  src: string;
  poster?: string;
  className?: string;
  rootMargin?: string;
}

// Video muto in loop che parte da solo, ma viene richiesto solo quando sta per entrare
// nel viewport. Prima dell'attivazione il <video> non ha src (nessun download) e mostra il poster.
// Con prefers-reduced-motion resta il poster statico.
export default function LazyAutoplayVideo({
  src,
  poster,
  className = '',
  rootMargin = '800px 0px',
}: LazyAutoplayVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) {
      setActive(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  useEffect(() => {
    const v = ref.current;
    if (!active || !v) return;
    v.muted = true;
    v.play().catch(() => {});
  }, [active]);

  return (
    <video
      ref={ref}
      src={active ? src : undefined}
      poster={poster}
      autoPlay={active}
      muted
      loop
      playsInline
      preload={active ? 'auto' : 'none'}
      className={className}
    />
  );
}
