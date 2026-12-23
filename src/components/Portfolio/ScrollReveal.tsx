'use client';

import { useEffect } from 'react';

const revealTargets = [
  'header a',
  'header button',
  'main h1',
  'main h2',
  'main h3',
  'main p',
  'main li',
  'main article',
  'main figure',
  'main a',
  'main button',
  'main span',
  'main strong',
  'main small',
  'footer a',
  'footer p',
  'footer small',
].join(', ');

export default function ScrollReveal() {
  useEffect(() => {
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(revealTargets),
    );

    if (
      targets.length === 0 ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    document.documentElement.classList.add('reveal-ready');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target instanceof HTMLElement) {
              entry.target.dataset.scrollReveal = 'visible';
            }
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -48px 0px',
      },
    );

    targets.forEach((target, index) => {
      target.dataset.scrollReveal = 'pending';
      target.style.setProperty('--reveal-delay', `${(index % 5) * 65}ms`);
      observer.observe(target);
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
