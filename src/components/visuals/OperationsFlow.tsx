import { useEffect, useId, useRef, useState } from 'react';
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

/* Light drawing palette: charcoal type, hairline strokes, orange for the selected area and the
   inspection decision (people), blue for the information bus and the records agents post to it. */
const C = {
  ink: '#17212b',
  text: '#526170',
  muted: '#5b6874',
  line: '#dfe5ea',
  lineStrong: '#c7d0d8',
  zoneStroke: '#b3bdc6',
  floor: '#f5f7f8',
  orange: '#f05a28',
  orangeText: '#b83c15',
  orangeSoft: '#fdece5',
  blue: '#356b91',
  blueLight: '#6f9bbd',
  blueText: '#264f6d',
  blueSoft: '#e4eef5',
  material: '#2c3a47',
  rework: '#b07a0c',
  reworkText: '#845700',
};
const MONO = 'IBM Plex Mono, monospace';

/** Width of a record chip on the bus, sized to its label (monospace, 12.5px). */
const chipWidth = (label: string) => Math.max(124, Math.round(label.length * 7.6 + 26));

/**
 * Experience D — manufacturing operations visualisation.
 * Material moves along the floor; information moves on a parallel bus, posted by each area.
 */
export function OperationsFlow({ compact = false }: { compact?: boolean }) {
  const [active, setActive] = useState<string>('shop');
  const rootRef = useRef<HTMLDivElement>(null);
  const gridId = `ops-grid-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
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
    <div ref={rootRef} className="-mx-5 overflow-hidden border-y border-line bg-white shadow-card sm:mx-0 sm:rounded-[10px] sm:border">
      <div className="no-scrollbar relative overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full min-w-[980px]" role="img" aria-labelledby="ops-title ops-desc">
          <title id="ops-title">Material and information moving through a factory on CANARES Factoryx</title>
          <desc id="ops-desc">
            Material flows from the receiving gate through stores, the shop floor and the quality gate to the dispatch bay. Each area posts its record — GIN and GRN, stock
            ledger, work order, QC and NCR, packing slip and invoice — to a shared information bus.
          </desc>

          {/* Drawing sheet */}
          <defs>
            <pattern id={gridId} width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke={C.ink} strokeOpacity="0.045" strokeWidth="1" />
            </pattern>
          </defs>
          <rect x="0" y="0" width={W} height={H} fill={`url(#${gridId})`} />

          {/* Information bus */}
          <rect x="40" y={BUS_Y - 35} width="22" height="10" rx="2" fill={C.blue} />
          <text x="74" y={BUS_Y - 26} fill={C.blue} fontSize="13" fontWeight="500" fontFamily={MONO} letterSpacing="2">
            INFORMATION · SHARED CANARES Factoryx RECORDS
          </text>
          <line x1="40" y1={BUS_Y} x2={W - 40} y2={BUS_Y} stroke={C.blue} strokeOpacity="0.6" strokeWidth="1.5" />
          <line x1="40" y1={BUS_Y + 8} x2={W - 40} y2={BUS_Y + 8} stroke={C.blueLight} strokeOpacity="0.4" strokeWidth="1" />
          <text x={W - 40} y={BUS_Y - 12} textAnchor="end" fill={C.text} fontSize="12.5" fontFamily={MONO}>
            → Dashboards · Tally
          </text>

          {/* Info tokens */}
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} data-info opacity="0">
              <rect x="40" y={BUS_Y - 5} width="22" height="10" rx="2" fill={C.blue} />
              <line x1="45" y1={BUS_Y} x2="57" y2={BUS_Y} stroke="#ffffff" strokeOpacity="0.85" strokeWidth="1" />
            </g>
          ))}

          {/* Floor outline */}
          <rect x="40" y={FLOOR_TOP - 40} width={W - 80} height={FLOOR_BOTTOM - FLOOR_TOP + 80} rx="4" fill={C.floor} stroke={C.lineStrong} strokeDasharray="2 6" />

          {zones.map((z) => {
            const on = z.id === active;
            const cx = z.x + z.w / 2;
            const cw = chipWidth(z.doc);
            return (
              <g key={z.id} className="cursor-pointer" onClick={() => setActive(z.id)}>
                {/* posting line to bus */}
                <line
                  x1={cx}
                  y1={FLOOR_TOP}
                  x2={cx}
                  y2={BUS_Y + 14}
                  stroke={on ? C.blue : C.blueLight}
                  strokeOpacity={on ? 1 : 0.6}
                  strokeWidth={on ? 1.5 : 1}
                  className="flow-dash"
                />
                <rect
                  x={cx - cw / 2}
                  y={BUS_Y + 26}
                  width={cw}
                  height="26"
                  rx="3"
                  fill={on ? C.blue : '#ffffff'}
                  stroke={on ? C.blue : C.blueLight}
                  strokeOpacity={on ? 1 : 0.7}
                />
                <text x={cx} y={BUS_Y + 43} textAnchor="middle" fontSize="12.5" fontWeight="500" fontFamily={MONO} fill={on ? '#ffffff' : C.blueText}>
                  {z.doc}
                </text>
                {/* zone */}
                <rect
                  x={z.x}
                  y={FLOOR_TOP}
                  width={z.w}
                  height={FLOOR_BOTTOM - FLOOR_TOP}
                  rx="3"
                  fill={on ? C.orangeSoft : '#ffffff'}
                  stroke={on ? C.orange : C.zoneStroke}
                  strokeWidth={on ? 1.6 : 1}
                />
                {on && <rect x={z.x} y={FLOOR_TOP} width={z.w} height="3" rx="1.5" fill={C.orange} />}
                <text x={z.x + 12} y={FLOOR_TOP + 27} fill={C.ink} fontSize="16" fontWeight="600">
                  {z.name}
                </text>
                <text x={z.x + 12} y={FLOOR_TOP + 47} fill={on ? C.orangeText : C.muted} fontSize="12" fontFamily={MONO}>
                  MODULE {moduleBySlug(z.module)?.number}
                </text>
              </g>
            );
          })}

          {/* Floor label, masked so posting lines pass behind it */}
          <rect x="44" y={FLOOR_TOP - 66} width="262" height="22" fill="#ffffff" />
          <g transform={`translate(48 ${FLOOR_TOP - 62})`}>
            <rect width="14" height="14" rx="1" fill={C.material} />
            <rect x="3.5" y="3.5" width="7" height="7" fill="none" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="1" />
          </g>
          <text x="72" y={FLOOR_TOP - 50} fill={C.text} fontSize="12.5" fontWeight="500" fontFamily={MONO} letterSpacing="2">
            MATERIAL · PLANT FLOOR
          </text>

          {/* Shop floor stage cells */}
          {shopCells.map((c, i) => {
            const shop = zones[2];
            const cw = (shop.w - 24) / 4;
            const x = shop.x + 12 + i * cw;
            return (
              <g key={c} pointerEvents="none">
                <rect x={x + 3} y={LINE_Y - 44} width={cw - 6} height="88" rx="2" fill="none" stroke={C.lineStrong} strokeDasharray="3 4" />
                <text x={x + cw / 2} y={LINE_Y + 66} textAnchor="middle" fill={C.text} fontSize="12" fontFamily={MONO}>
                  {c.toUpperCase()}
                </text>
              </g>
            );
          })}

          {/* Conveyor line */}
          <line x1="20" y1={LINE_Y} x2={W - 20} y2={LINE_Y} stroke="#8995a0" strokeWidth="2" />
          {Array.from({ length: 38 }).map((_, i) => (
            <path key={i} d={`M ${40 + i * 30} ${LINE_Y - 4} l 5 4 l -5 4`} fill="none" stroke="#8995a0" strokeOpacity="0.7" strokeWidth="1" />
          ))}

          {/* QC decision diamond + rework loop */}
          <rect x={875 - 13} y={LINE_Y - 13} width="26" height="26" transform={`rotate(45 875 ${LINE_Y})`} fill="#ffffff" stroke={C.orange} strokeWidth="1.6" />
          <circle cx="875" cy={LINE_Y} r="3.5" fill={C.orange} />
          <path d={`M 875 ${LINE_Y + 20} C 875 ${FLOOR_BOTTOM + 70}, 712 ${FLOOR_BOTTOM + 70}, 702 ${LINE_Y + 46}`} fill="none" stroke={C.rework} strokeWidth="1.4" strokeDasharray="5 5" />
          <path d={`M 696 ${LINE_Y + 56} l 6 -10 l 6 10`} fill="none" stroke={C.rework} strokeWidth="1.4" />
          <text x="782" y={FLOOR_BOTTOM + 62} textAnchor="middle" fill={C.reworkText} fontSize="12" fontWeight="500" fontFamily={MONO}>
            REWORK · NCR RAISED AUTOMATICALLY
          </text>

          {/* Supplier and customer ends */}
          <text x="40" y={H - 18} fill={C.text} fontSize="12.5" fontFamily={MONO}>
            ← SUPPLIER · PO CONFIRMED BY LINK / WHATSAPP
          </text>
          <text x={W - 40} y={H - 18} textAnchor="end" fill={C.text} fontSize="12.5" fontFamily={MONO}>
            CUSTOMER · DISPATCH EMAIL →
          </text>

          {/* Material tokens */}
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} data-material opacity="0">
              <rect x="20" y={LINE_Y - 9} width="18" height="18" rx="1.5" fill={C.material} />
              <rect x="24" y={LINE_Y - 5} width="10" height="10" fill="none" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="1" />
            </g>
          ))}
        </svg>
      </div>

      {/* Zone selector + explanation */}
      <div className={cn('grid gap-8 border-t border-line px-5 py-7 sm:px-8 sm:py-8', compact ? 'lg:grid-cols-12' : 'lg:grid-cols-12')}>
        <div className="lg:col-span-5">
          <p className="label-mono mb-3 text-steel-500">Explore an area of the plant</p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Plant areas">
            {zones.map((z) => {
              const on = z.id === active;
              return (
                <button
                  key={z.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setActive(z.id)}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-[4px] px-3 py-2 text-sm font-medium transition-colors',
                    on
                      ? 'bg-signal-soft text-signal-700 ring-1 ring-inset ring-signal'
                      : 'bg-white text-ink-800 ring-1 ring-inset ring-line-strong hover:text-ink-950 hover:ring-ink-900',
                  )}
                >
                  <span aria-hidden="true" className={cn('size-1.5 rounded-full', on ? 'bg-signal' : 'bg-steel-300')} />
                  {z.name}
                </button>
              );
            })}
          </div>
        </div>
        <div className="lg:col-span-7" aria-live="polite">
          <div key={zone.id} className="page-enter border-l-2 border-blue pl-6">
            <p className="label-mono text-blue">Recorded here · {zone.doc}</p>
            <p className="mt-2 text-[1.02rem] leading-relaxed text-ink-700">{zone.recorded}</p>
            {mod && (
              <Link to={`/modules/${mod.slug}`} className="link-arrow mt-4 text-sm text-ink-950">
                <span className="font-mono text-xs text-signal-700">{mod.number}</span> {mod.name} <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
