import { useEffect, useRef } from 'react';
import { challenges } from '../../../content/home';
import { getGsap } from '../../../lib/gsap';

/** Section 2 — the problems, told as one day in a disconnected factory. */
export function HomeChallenges() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const line = lineRef.current;
    if (!section || !line) return;
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: section.querySelector('[data-timeline]'), start: 'top 65%', end: 'bottom 65%', scrub: 0.6 },
        },
      );
      section.querySelectorAll<HTMLElement>('[data-challenge]').forEach((el) => {
        gsap.fromTo(
          el.querySelector('[data-dot]'),
          { backgroundColor: 'rgba(12,19,26,0.15)' },
          { backgroundColor: '#f2581b', scrollTrigger: { trigger: el, start: 'top 65%', toggleActions: 'play none none reverse' }, duration: 0.3 },
        );
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative bg-paper py-24 sm:py-32 lg:py-40" aria-labelledby="challenges-heading">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <p className="eyebrow flex items-center gap-3 text-steel-500" data-reveal>
              <span className="text-signal-700">01</span>
              <span aria-hidden="true" className="h-px w-8 bg-ink-900/25" />
              The manufacturing challenge
            </p>
            <h2 id="challenges-heading" className="heading-xl mt-6 text-balance text-ink-950" data-reveal>
              Most factories don’t have a production problem. They have a coordination problem.
            </h2>
            <p className="lede mt-6 max-w-md text-ink-700" data-reveal data-reveal-delay="0.1">
              Machines and people are rarely the constraint. The delay lives between departments — in the indent nobody raised, the approval nobody saw, the stock
              figure nobody trusts.
            </p>
            <p className="mt-8 font-mono text-xs uppercase tracking-[0.14em] text-steel-500" data-reveal data-reveal-delay="0.15">
              A day in a disconnected factory →
            </p>
          </div>
        </div>

        <div className="relative lg:col-span-7" data-timeline>
          <span aria-hidden="true" className="absolute bottom-2 left-[0.3rem] top-2 w-px bg-ink-900/12 sm:left-[4.85rem]" />
          <span
            ref={lineRef}
            aria-hidden="true"
            className="absolute bottom-2 left-[0.3rem] top-2 w-px origin-top bg-signal sm:left-[4.85rem]"
            style={{ transform: 'scaleY(0)' }}
          />
          <ol className="space-y-12 sm:space-y-16">
            {challenges.map((c) => (
              <li key={c.id} data-challenge className="relative grid gap-3 pl-8 sm:grid-cols-[4.85rem_1fr] sm:gap-0 sm:pl-0" data-reveal>
                <span className="font-mono text-sm text-steel-500 tabular sm:pt-1">{c.time}</span>
                <span data-dot aria-hidden="true" className="absolute left-0 top-1.5 size-[0.65rem] rounded-full bg-ink-900/15 ring-4 ring-paper sm:left-[4.55rem]" />
                <div className="sm:pl-10">
                  <h3 className="heading-md text-ink-950">{c.title}</h3>
                  <p className="mt-3 max-w-xl text-[1.05rem] leading-relaxed text-ink-700">{c.story}</p>
                  <p className="mt-4 inline-flex items-start gap-2.5 border-l-2 border-signal pl-3 text-[0.95rem] font-medium text-ink-900">{c.cost}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
