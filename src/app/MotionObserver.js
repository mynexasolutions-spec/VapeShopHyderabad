'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const REVEAL_SELECTOR = [
  '.section-header-wrap',
  '.product-card',
  '.collection-card',
  '.info-list li',
  '.ab-stat',
  '.ab-story-media',
  '.ab-story-text',
  '.ab-feature',
  '.ab-step',
  '.ab-brand',
  '.ab-cta',
  '.pd-media-card',
  '.pd-info',
  '.pd-panel',
  '.pd-policy',
  '.pd-facts li',
  '.pd-trust-item',
  '.blog-card',
  '.loc-area-cards a',
  '.loc-area-links li',
  '.shop-header-banner',
  '.shop-toolbar',
  '.shop-sidebar',
  '.footer-col',
].join(', ');

export default function MotionObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const progressEl = document.getElementById('scroll-progress-bar');
    const headerEl = document.getElementById('header');

    const updateScrollUI = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      if (progressEl) {
        progressEl.style.transform = `scaleX(${ratio})`;
      }
      if (headerEl) {
        headerEl.classList.toggle('is-scrolled', scrollTop > 20);
      }
    };

    updateScrollUI();
    window.addEventListener('scroll', updateScrollUI, { passive: true });
    window.addEventListener('resize', updateScrollUI, { passive: true });

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      return () => {
        window.removeEventListener('scroll', updateScrollUI);
        window.removeEventListener('resize', updateScrollUI);
      };
    }

    const handled = new WeakSet();

    const triggerEnter = (el) => {
      if (el.classList.contains('motion-enter')) return;
      el.classList.add('motion-enter');
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            triggerEnter(entry.target);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0, rootMargin: '0px 0px -20px 0px' }
    );

    const registerElements = () => {
      const nodes = document.querySelectorAll(REVEAL_SELECTOR);
      const viewportH = window.innerHeight || 900;
      const parentCounters = new WeakMap();

      nodes.forEach((el) => {
        if (handled.has(el)) return;
        handled.add(el);

        const parent = el.parentElement;
        const idx = parent ? (parentCounters.get(parent) || 0) : 0;
        if (parent) parentCounters.set(parent, idx + 1);

        el.style.setProperty('--motion-delay', `${(idx % 6) * 55}ms`);

        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportH) {
          triggerEnter(el);
        } else {
          observer.observe(el);
        }
      });
    };

    registerElements();

    let rafId = 0;
    const mutationObserver = new MutationObserver(() => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(registerElements);
    });
    const mainEl = document.querySelector('main');
    if (mainEl) {
      mutationObserver.observe(mainEl, { childList: true, subtree: true });
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      mutationObserver.disconnect();
      observer.disconnect();
      window.removeEventListener('scroll', updateScrollUI);
      window.removeEventListener('resize', updateScrollUI);
    };
  }, [pathname]);

  return <div id="scroll-progress-bar" className="scroll-progress-bar" aria-hidden="true" />;
}
