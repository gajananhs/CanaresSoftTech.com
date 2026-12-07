import { useEffect } from 'react';

/**
 * Adds `.is-revealed` to elements marked with `data-reveal` as they enter the viewport.
 * Optional `data-reveal-delay` (seconds) staggers siblings. Re-scans when the route changes and
 * when new nodes are added (tabs, accordions).
 */
export function useRevealOnScroll(scopeKey: string) {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealAll = () =>
      document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-revealed)').forEach((el) => el.classList.add('is-revealed'));

    if (reduce || typeof IntersectionObserver === 'undefined') {
      revealAll();
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const delay = el.dataset.revealDelay;
            if (delay) el.style.setProperty('--reveal-delay', `${delay}s`);
            el.classList.add('is-revealed');
            io.unobserve(el);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    const scan = () => {
      document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-revealed)').forEach((el) => io.observe(el));
    };
    scan();

    const mo = new MutationObserver(() => scan());
    const main = document.getElementById('main');
    if (main) mo.observe(main, { childList: true, subtree: true });

    // Safety net: never leave content hidden (e.g. if an observer misfires on very tall elements).
    const timer = window.setTimeout(() => {
      document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-revealed)').forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) el.classList.add('is-revealed');
      });
    }, 1800);

    return () => {
      io.disconnect();
      mo.disconnect();
      window.clearTimeout(timer);
    };
  }, [scopeKey]);
}
