'use client';

import { useEffect } from 'react';

export default function HomeSectionMotion() {
  useEffect(() => {
    const home = document.querySelector('.fv-home');
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const revealMotions = {
      'fv-home-hero-wrap': 'zoom',
      'fv-home-categories': 'from-left',
      'fv-home-benefits': 'from-right',
      'fv-home-featured': 'rise',
      'fv-home-deals': 'zoom',
      'fv-home-bestsellers': 'from-left',
      'fv-home-showcase': 'from-right',
      'fv-home-trending': 'rise',
    };

    if (!home || reducedMotion || !('IntersectionObserver' in window)) {
      return;
    }

    const sections = Array.from(home.children).filter((child) =>
      child.matches('.fv-home-hero-wrap, section')
    );
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add('fv-section-reveal-visible');
        currentObserver.unobserve(entry.target);
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -4% 0px',
    });

    sections.forEach((section) => {
      const motionClass = Array.from(section.classList).find((className) => revealMotions[className]);
      section.dataset.reveal = revealMotions[motionClass] || 'rise';
      section.classList.add('fv-section-reveal-pending');
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
