import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { getGsap } from '../../lib/gsap';
import { moduleBySlug } from '../../content/modules';
import { cn } from '../../lib/cn';

interface Zone {
  id: string;
  name: string;
  x: number;
  w: number;
  module: string;
  doc: string;
  recorded: string;
}

const zones: Zone[] = [
  { id: 'receiving', name: 'Gate & receiving', x: 70, w: 150, module: 'purchase', doc: 'GIN · GRN', recorded: 'Material arriving against a confirmed purchase order is recorded at the gate (GIN) and received into stores (GRN). Incoming inspection decides what is accepted.' },
  { id: 'stores', name: 'Stores', x: 240, w: 150, module: 'inventory', doc: 'Stock ledger', recorded: 'Accepted material is booked into stock, store by store. Reservations hold it for open orders; minimum levels raise alerts and indents.' },
  { id: 'shop', name: 'Shop floor', x: 410, w: 390, module: 'shop-floor', doc: 'Work order', recorded: 'Material is issued to the work order and moves through each production stage on the board. Batches and subcontracted job work are tracked.' },
  { id: 'qc', name: 'Quality gate', x: 820, w: 110, module: 'quality', doc: 'QC · NCR', recorded: 'Inspection decides whether work moves on. A failure raises an NCR automatically and sends the work back into rework.' },
  { id: 'dispatch', name: 'Dispatch bay', x: 950, w: 180, module: 'dispatch', doc: 'Packing slip · Invoice', recorded: 'Packing slips are ready each day. Dispatch is authorised, the challan travels with the goods, the invoice is created and posted to Tally.' },
];

const shopCells = ['Material', 'Assembly', 'Processing', 'Testing'];

const W = 1200;
const H = 540;
const BUS_Y = 96;
const FLOOR_TOP = 250;
const FLOOR_BOTTOM = 430;
const LINE_Y = 352;

/**
 * Experience D — manufacturing operations visualisation.
 * Material moves along the floor; information moves on a parallel bus, posted by each area.
 */
export function OperationsFlow({ compact = false }: { compact?: boolean }) {
  const [active, setActive] = useState<string>('shop');
  const rootRef = useRef<HTMLDivElement>(null);
  const zone = zones.find((z) => z.id === active) ?? zones[2];
  const mod = moduleBySlug(zone.module);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const { gsap, ScrollTrigger } = getGsap();
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({ repeat: -1, paused: true });
      const materials = root.querySelectorAll<SVGGElement>('[data-material]');
      const infos = root.querySelectorAll<SVGGElement>('[data-info]');
      materials.forEach((el, i) => {
        const t0 = i * 2.4;
        tl.set(el, { opacity: 1 }, t0)
          .fromTo(el, { x: 0 }, { x: W - 40, duration: 12, ease: 'none' }, t0)
          .set(el, { opacity: 0 }, t0 + 12);
      });
      infos.forEach((el, i) => {
        const t0 = i * 1.4 + 0.6;
        tl.set(el, { opacity: 1 }, t0)
          .fromTo(el, { x: 0 }, { x: W - 140, duration: 7, ease: 'none' }, t0)
          .set(el, { opacity: 0 }, t0 + 7);
      });
      tl.progress(0.5);
      const st = ScrollTrigger.create({
        trigger: root,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => (self.isActive ? tl.play() : tl.pause()),
      });
      return () => {
        st.kill();
        tl.kill();
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={rootRef}>
      <div className="no-scrollbar -mx-5 relative overflow-x-auto px-5 sm:mx-0 sm:px-0">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full min-w-[820px]" role="img" aria-labelledby="ops-title ops-desc">
          <title id="ops-title">Material and information moving through a factory on CANARES ERP</title>
          <desc id="ops-desc">
            Material flows from the receiving gate through stores, the shop floor and the quality gate to the dispatch bay. Each area posts its record — GIN and GRN, stock
            ledger, work order, QC and NCR, packing slip and invoice — to a shared information bus.
          </desc>

          {/* Information bus */}
          <text x="40" y={BUS_Y - 30} fill="#7cc6d6" fontSize="13" fontFamily="IBM Plex Mono, monospace" letterSpacing="2">
            INFORMATION · SHARED CANARES ERP RECORDS
          </text>
          <line x1="40" y1={BUS_Y} x2={W - 40} y2={BUS_Y} stroke="#7cc6d6" strokeOpacity="0.5" strokeWidth="1.5" />
          <line x1="40" y1={BUS_Y + 8} x2={W - 40} y2={BUS_Y + 8} stroke="#7cc6d6" strokeOpacity="0.18" strokeWidth="1" />
          <text x={W - 40} y={BUS_Y - 12} textAnchor="end" fill="#a9b3bc" fontSize="12" fontFamily="IBM Plex Mono, monospace">
            → Dashboards · Tally
          </text>

          {/* Info tokens */}
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} data-info opacity="0">
              <rect x="40" y={BUS_Y - 5} width="22" height="10" rx="2" fill="#7cc6d6" />
            </g>
          ))}

          {/* Floor outline */}
          <rect x="40" y={FLOOR_TOP - 40} width={W - 80} height={FLOOR_BOTTOM - FLOOR_TOP + 80} fill="none" stroke="rgba(255,255,255,0.14)" strokeDasharray="2 6" />
          <text x="48" y={FLOOR_TOP - 50} fill="#84919c" fontSize="12" fontFamily="IBM Plex Mono, monospace" letterSpacing="2">
            MATERIAL · PLANT FLOOR
          </text>

          {zones.map((z) => {
            const on = z.id === active;
            const cx = z.x + z.w / 2;
            return (
              <g key={z.id} className="cursor-pointer" onClick={() => setActive(z.id)}>
                {/* posting line to bus */}
                <line x1={cx} y1={FLOOR_TOP} x2={cx} y2={BUS_Y + 14} stroke={on ? '#7cc6d6' : 'rgba(124,198,214,0.3)'} strokeWidth={on ? 1.5 : 1} className="flow-dash" />
                <rect x={cx - 62} y={BUS_Y + 26} width="124" height="26" rx="2" fill={on ? '#7cc6d6' : '#15212c'} stroke={on ? '#7cc6d6' : 'rgba(124,198,214,0.4)'} />
                <text x={cx} y={BUS_Y + 43} textAnchor="middle" fontSize="12.5" fontFamily="IBM Plex Mono, monospace" fill={on ? '#070b0f' : '#cfe9ef'}>
                  {z.doc}
                </text>
                {/* zone */}
                <rect
                  x={z.x}
                  y={FLOOR_TOP}
                  width={z.w}
                  height={FLOOR_BOTTOM - FLOOR_TOP}
                  fill={on ? 'rgba(242,88,27,0.08)' : 'rgba(255,255,255,0.02)'}
                  stroke={on ? '#f2581b' : 'rgba(255,255,255,0.22)'}
                  strokeWidth={on ? 1.6 : 1}
                />
                <text x={z.x + 12} y={FLOOR_TOP + 26} fill="#ffffff" fontSize="16" fontWeight="600">
                  {z.name}
                </text>
                <text x={z.x + 12} y={FLOOR_TOP + 46} fill={on ? '#f2581b' : '#84919c'} fontSize="12" fontFamily="IBM Plex Mono, monospace">
                  MODULE {moduleBySlug(z.module)?.number}
                </text>
              </g>
            );
          })}

          {/* Shop floor stage cells */}
          {shopCells.map((c, i) => {
            const shop = zones[2];
            const cw = (shop.w - 24) / 4;
            const x = shop.x + 12 + i * cw;
            return (
              <g key={c} pointerEvents="none">
                <rect x={x + 3} y={LINE_Y - 44} width={cw - 6} height="88" fill="none" stroke="rgba(255,255,255,0.12)" strokeDasharray="3 4" />
                <text x={x + cw / 2} y={LINE_Y + 66} textAnchor="middle" fill="#a9b3bc" fontSize="11.5" fontFamily="IBM Plex Mono, monospace">
                  {c.toUpperCase()}
                </text>
              </g>
            );
          })}

          {/* Conveyor line */}
          <line x1="20" y1={LINE_Y} x2={W - 20} y2={LINE_Y} stroke="rgba(255,255,255,0.35)" strokeWidth="2" />
          {Array.from({ length: 38 }).map((_, i) => (
            <path key={i} d={`M ${40 + i * 30} ${LINE_Y - 4} l 5 4 l -5 4`} fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
          ))}

          {/* QC decision diamond + rework loop */}
          <rect x={875 - 13} y={LINE_Y - 13} width="26" height="26" transform={`rotate(45 875 ${LINE_Y})`} fill="#101922" stroke="#f2581b" strokeWidth="1.5" />
          <path d={`M 875 ${LINE_Y + 20} C 875 ${FLOOR_BOTTOM + 70}, 700 ${FLOOR_BOTTOM + 70}, 690 ${LINE_Y + 46}`} fill="none" stroke="#d99a06" strokeWidth="1.4" strokeDasharray="5 5" />
          <path d={`M 684 ${LINE_Y + 56} l 6 -10 l 6 10`} fill="none" stroke="#d99a06" strokeWidth="1.4" />
          <text x="782" y={FLOOR_BOTTOM + 62} textAnchor="middle" fill="#d99a06" fontSize="12" fontFamily="IBM Plex Mono, monospace">
            REWORK · NCR RAISED AUTOMATICALLY
          </text>

          {/* Supplier and customer ends */}
          <text x="40" y={H - 18} fill="#84919c" fontSize="12" fontFamily="IBM Plex Mono, monospace">
            ← SUPPLIER · PO CONFIRMED BY LINK / WHATSAPP
          </text>
          <text x={W - 40} y={H - 18} textAnchor="end" fill="#84919c" fontSize="12" fontFamily="IBM Plex Mono, monospace">
            CUSTOMER · DISPATCH EMAIL →
          </text>

          {/* Material tokens */}
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} data-material opacity="0">
              <rect x="20" y={LINE_Y - 9} width="18" height="18" fill="#f2581b" />
              <rect x="24" y={LINE_Y - 5} width="10" height="10" fill="none" stroke="#070b0f" strokeWidth="1" />
            </g>
          ))}
        </svg>
      </div>

      {/* Zone selector + explanation */}
      <div className={cn('mt-8 grid gap-8', compact ? 'lg:grid-cols-12' : 'lg:grid-cols-12')}>
        <div className="lg:col-span-5">
          <p className="label-mono mb-3 text-steel-400">Explore an area of the plant</p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Plant areas">
            {zones.map((z) => (
              <button
                key={z.id}
                type="button"
                aria-pressed={z.id === active}
                onClick={() => setActive(z.id)}
                className={cn(
                  'rounded-[2px] px-3 py-2 text-sm font-medium transition-colors',
                  z.id === active ? 'bg-signal text-ink-950' : 'text-steel-200 ring-1 ring-white/15 hover:text-white hover:ring-white/40',
                )}
              >
                {z.name}
              </button>
            ))}
          </div>
        </div>
        <div className="lg:col-span-7" aria-live="polite">
          <div key={zone.id} className="page-enter border-l border-white/15 pl-6">
            <p className="label-mono text-flux">Recorded here · {zone.doc}</p>
            <p className="mt-2 text-[1.02rem] leading-relaxed text-steel-100">{zone.recorded}</p>
            {mod && (
              <Link to={`/modules/${mod.slug}`} className="link-arrow mt-4 text-sm text-white">
                <span className="font-mono text-xs text-signal">{mod.number}</span> {mod.name} <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
