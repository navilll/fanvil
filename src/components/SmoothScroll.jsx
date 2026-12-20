'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import Lenis from 'lenis';

export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({ autoRaf: false, smoothWheel: true });
    const updateScroll = (time) => lenis.raf(time * 1000);

    gsap.ticker.add(updateScroll);

    return () => {
      gsap.ticker.remove(updateScroll);
      lenis.destroy();
    };
  }, []);

  return null;
}
