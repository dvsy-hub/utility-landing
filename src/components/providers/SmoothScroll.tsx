'use client';

import Lenis from 'lenis';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, type ReactNode } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { prefersReducedMotion } from '@/lib/motion';

interface SmoothScrollApi {
  scrollToSection: (id: string, progress?: number) => void;
}

const SmoothScrollContext = createContext<SmoothScrollApi | null>(null);

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9 });
    lenisRef.current = lenis;

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    lenis.on('scroll', ScrollTrigger.update);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToSection = useCallback((id: string, progress = 0) => {
    const section = document.getElementById(id);
    if (!section) return;

    const top = section.getBoundingClientRect().top + window.scrollY;
    const pinnedDistance = Math.max(0, section.offsetHeight - window.innerHeight);
    const target = Math.round(top + pinnedDistance * progress);

    const lenis = lenisRef.current;
    if (!lenis) {
      window.scrollTo({ top: target, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      return;
    }

    const screens = Math.abs(target - window.scrollY) / window.innerHeight;
    lenis.scrollTo(target, { duration: Math.min(3.2, Math.max(1.3, screens * 0.35)), easing: easeInOutCubic });
  }, []);

  const api = useMemo(() => ({ scrollToSection }), [scrollToSection]);

  return <SmoothScrollContext value={api}>{children}</SmoothScrollContext>;
}

export function useSmoothScroll(): SmoothScrollApi {
  const context = useContext(SmoothScrollContext);
  if (!context) throw new Error('useSmoothScroll must be used inside <SmoothScroll>');
  return context;
}
