import { useEffect, useRef } from 'react';
import { getGsap } from '../../../lib/gsap';
import { site } from '../../../config/site';
import { cn } from '../../../lib/cn';

const statement =
  'CANARES ERP replaces the spreadsheets, registers and message threads between departments with one platform. An order, a BOM, a purchase order or an inspection is recorded once — and every department that needs it works from that same record.';

const readers = {
  left: [
    { dept: 'Planning', uses: 'Explodes the BOM against the order', doc: 'WO-3331 generated' },
    { dept: 'Purchase', uses: 'Buys what the order is short of', doc: 'PO-2423 confirmed' },
    { dept: 'Production', uses: 'Builds it, stage by stage', doc: 'WO-3331 · Assembly' },
  ],
  right: [
    { dept: 'Quality', uses: 'Inspects before it moves on', doc: 'QC-5518 passed' },
    { dept: 'Dispatch', uses: 'Packs and ships it', doc: 'DS-0917 packing slip' },
    { dept: 'Accounts', uses: 'Invoices and posts to Tally', doc: 'INV-2611 synced' },
  ],
};

function Reader({ dept, uses, doc, side }: { dept: string; uses: string; doc: string; side: 'left' | 'right' }) {
  return (
    <div className="relative" data-reveal>
      <div className="rounded-[3px] border border-ink-900/10 bg-white p-4">
        <p className="label-mono text-steel-500">{dept}</p>
        <p className="mt-1.5 font-semibold leading-snug text-ink-950">{uses}</p>
        <p className="mt-2 font-mono text-[0.72rem] text-signal-700">{doc}</p>
      </div>
      <span
        aria-hidden="true"
        className={cn('absolute top-1/2 hidden h-px w-12 bg-ink-900/25 lg:block xl:w-16', side === 'left' ? 'left-full' : 'right-full')}
      >
        <span className={cn('absolute -top-[3px] size-[7px] rounded-full bg-signal', side === 'left' ? 'right-0' : 'left-0')} />
      </span>
    </div>
  );
}

/** Section 3 — introduces CANARES ERP as one integrated platform. */
export function HomeIntro() {
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const words = el.querySelectorAll('[data-word]');
      gsap.fromTo(
        words,
        { color: '#b9bfc4' },
        { color: '#0c131a', stagger: 0.04, ease: 'none', scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: 0.4 } },
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <section className="relative bg-white py-24 sm:py-32 lg:py-40" aria-labelledby="intro-heading">
      <div className="container-x">
        <p className="eyebrow flex items-center gap-3 text-steel-500" data-reveal>
          <span className="text-signal-700">02</span>
          <span aria-hidden="true" className="h-px w-8 bg-ink-900/25" />
          One integrated platform
        </p>
        <h2 id="intro-heading" className="sr-only">
          One integrated platform for every manufacturing department
        </h2>
        <p ref={textRef} className="mt-8 max-w-[62rem] text-[clamp(1.65rem,3.4vw,3.1rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-ink-950">
          {statement.split(' ').map((w, i) => (
            <span key={i} data-word>
              {w}{' '}
            </span>
          ))}
        </p>

        <dl className="mt-16 grid gap-px overflow-hidden rounded-[3px] bg-ink-900/10 sm:grid-cols-3" data-reveal>
          {[
            { v: String(site.facts.modules), k: 'Integrated modules', d: 'From Design & Engineering to Mobile — one platform, one login.' },
            { v: String(site.facts.features), k: 'Features', d: 'Covering the full manufacturing lifecycle and the business around it.' },
            { v: '8', k: 'Departments, one flow', d: 'Engineering, planning, procurement, inventory, production, quality, dispatch, finance.' },
          ].map((s) => (
            <div key={s.k} className="flex flex-col-reverse justify-end gap-2 bg-paper p-6 sm:p-8">
              <dt>
                <span className="block font-semibold text-ink-950">{s.k}</span>
                <span className="mt-1 block text-sm leading-relaxed text-ink-600">{s.d}</span>
              </dt>
              <dd className="text-6xl font-semibold tracking-[-0.04em] text-ink-950 tabular" style={{ fontStretch: '88%' }}>
                {s.v}
              </dd>
            </div>
          ))}
        </dl>

        {/* One record, every department */}
        <div className="mt-24 lg:mt-32">
          <div className="mb-12 max-w-2xl">
            <h3 className="heading-lg text-ink-950" data-reveal>
              One sales order. Every department working from it.
            </h3>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-ink-700" data-reveal data-reveal-delay="0.1">
              When a sales order is confirmed in CANARES ERP, planning, purchase, production, quality, dispatch and accounts all act on the same record — nobody re-keys
              it, and nobody works from an old copy.
            </p>
          </div>
          <div className="grid items-center gap-6 lg:grid-cols-[1fr_minmax(0,21rem)_1fr] lg:gap-12 xl:gap-16">
            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {readers.left.map((r) => (
                <Reader key={r.dept} {...r} side="left" />
              ))}
            </div>
            <div className="relative order-first lg:order-none" data-reveal>
              <div className="rounded-[4px] bg-ink-900 p-5 text-white shadow-[0_30px_60px_-30px_rgba(12,19,26,0.6)] sm:p-6">
                <div className="flex items-center justify-between">
                  <p className="label-mono text-steel-400">Sales order</p>
                  <span className="pill pill-warn">In production</span>
                </div>
                <p className="mt-3 font-mono text-2xl text-white">SO-1192</p>
                <dl className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-sm">
                  {[
                    ['Customer', 'Customer C'],
                    ['Customer part no.', 'C-PNL-40-R4'],
                    ['Item', 'Control panel CP-40 × 4'],
                    ['BOM', 'CP-40 · Rev D (approved)'],
                    ['Promised', '18 Dec'],
                    ['Currency', 'INR'],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-3">
                      <dt className="text-steel-400">{k}</dt>
                      <dd className="text-right text-steel-100">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-5 flex gap-1" aria-hidden="true">
                  {['Draft', 'Confirmed', 'In production', 'Dispatched'].map((s, i) => (
                    <span key={s} className={cn('h-1 flex-1 rounded-full', i <= 2 ? 'bg-signal' : 'bg-white/15')} />
                  ))}
                </div>
                <p className="mt-2 font-mono text-[0.62rem] text-steel-500">Draft → Confirmed → In production → Dispatched</p>
              </div>
              <p className="mt-3 text-center font-mono text-[0.65rem] text-steel-500">Illustrative sample record</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {readers.right.map((r) => (
                <Reader key={r.dept} {...r} side="right" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
