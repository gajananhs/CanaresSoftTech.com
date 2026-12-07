import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router';
import { ArrowDownLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { lifecycle } from '../../content/lifecycle';
import { moduleBySlug } from '../../content/modules';
import { useInView } from '../../hooks/useInView';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { cn } from '../../lib/cn';

const SIZE = 640;
const C = SIZE / 2;
const R = 236;
const NODE_R = 34;
const CORE_R = 96;

function polar(index: number, radius = R) {
  const angle = (index / lifecycle.length) * Math.PI * 2 - Math.PI / 2;
  return { x: C + radius * Math.cos(angle), y: C + radius * Math.sin(angle), angle };
}

/** Arc path between two ring positions, trimmed so it starts and ends outside the node circles. */
function arcPath(from: number, to: number) {
  const trim = (NODE_R + 8) / R; // radians
  const a0 = polar(from).angle + trim;
  const a1 = polar(to).angle - trim + (to === 0 ? Math.PI * 2 : 0);
  const p0 = { x: C + R * Math.cos(a0), y: C + R * Math.sin(a0) };
  const p1 = { x: C + R * Math.cos(a1), y: C + R * Math.sin(a1) };
  return `M ${p0.x.toFixed(2)} ${p0.y.toFixed(2)} A ${R} ${R} 0 0 1 ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`;
}

interface FactoryOSProps {
  /** Show the auto-advancing tour. */
  autoplay?: boolean;
  headingLevel?: 'h3' | 'h4';
}

/**
 * Experience A — the factory operating system.
 * Eight departments around a shared core. Selecting a department shows what it does, the modules
 * that support it, what it receives and hands off, and the business benefit.
 */
export function FactoryOS({ autoplay = true, headingLevel = 'h3' }: FactoryOSProps) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(autoplay);
  const reduced = usePrefersReducedMotion();
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.35 });
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const baseId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const stage = lifecycle[active];
  const Heading = headingLevel;

  useEffect(() => {
    if (!playing || reduced || !inView) return;
    const t = window.setInterval(() => setActive((i) => (i + 1) % lifecycle.length), 5200);
    return () => window.clearInterval(t);
  }, [playing, reduced, inView]);

  const select = useCallback((i: number, focus = false) => {
    setActive(i);
    setPlaying(false);
    if (focus) tabRefs.current[i]?.focus();
  }, []);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const n = lifecycle.length;
    let next: number | null = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % n;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + n) % n;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = n - 1;
    if (next !== null) {
      e.preventDefault();
      select(next, true);
    }
  };

  const prev = (active - 1 + lifecycle.length) % lifecycle.length;
  const next = (active + 1) % lifecycle.length;

  return (
    <div ref={ref} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
      {/* Ring */}
      <div className="relative mx-auto w-full max-w-[38rem] lg:col-span-7">
        <div className="relative aspect-square">
          <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
            <defs>
              <filter id={`${baseId}-lift`} x="-30%" y="-30%" width="160%" height="160%">
                <feDropShadow dx="0" dy="1.5" stdDeviation="2" floodColor="#17212b" floodOpacity="0.09" />
              </filter>
              <filter id={`${baseId}-core-lift`} x="-30%" y="-30%" width="160%" height="160%">
                <feDropShadow dx="0" dy="10" stdDeviation="14" floodColor="#17212b" floodOpacity="0.1" />
              </filter>
              <path id={`${baseId}-ring`} d={`M ${C} ${C - R} A ${R} ${R} 0 1 1 ${C - 0.01} ${C - R}`} />
            </defs>

            {/* Measurement rings — drafting texture */}
            <circle cx={C} cy={C} r={R + 54} fill="none" stroke="rgba(23,33,43,0.12)" strokeDasharray="2 6" />
            <circle cx={C} cy={C} r={R - 70} fill="none" stroke="rgba(23,33,43,0.07)" />
            {Array.from({ length: 72 }).map((_, i) => {
              const a = (i / 72) * Math.PI * 2;
              const r1 = R + 46;
              const r2 = R + (i % 9 === 0 ? 62 : 52);
              return (
                <line
                  key={i}
                  x1={C + r1 * Math.cos(a)}
                  y1={C + r1 * Math.sin(a)}
                  x2={C + r2 * Math.cos(a)}
                  y2={C + r2 * Math.sin(a)}
                  stroke={i % 9 === 0 ? 'rgba(23,33,43,0.3)' : 'rgba(23,33,43,0.14)'}
                  strokeWidth={i % 9 === 0 ? 1.2 : 0.6}
                />
              );
            })}

            {/* Spokes to the core — information moving to and from the shared record */}
            {lifecycle.map((s, i) => {
              const p = polar(i, R - NODE_R - 6);
              const q = polar(i, CORE_R + 6);
              const on = i === active;
              return (
                <line
                  key={s.id}
                  x1={q.x}
                  y1={q.y}
                  x2={p.x}
                  y2={p.y}
                  stroke={on ? '#356b91' : '#c7d0d8'}
                  strokeWidth={on ? 1.8 : 1}
                  className={on && !reduced ? 'flow-dash' : undefined}
                  strokeDasharray={on ? undefined : '3 5'}
                />
              );
            })}

            {/* Ring arcs — the handovers between departments */}
            {lifecycle.map((s, i) => {
              const j = (i + 1) % lifecycle.length;
              const incoming = j === active;
              const outgoing = i === active;
              return (
                <path
                  key={s.id}
                  d={arcPath(i, j)}
                  fill="none"
                  stroke={outgoing ? '#356b91' : incoming ? '#6f9bbd' : '#c7d0d8'}
                  strokeWidth={outgoing ? 2.2 : incoming ? 1.8 : 1.2}
                  strokeLinecap="round"
                  className={(outgoing || incoming) && !reduced ? 'flow-dash' : undefined}
                />
              );
            })}

            {/* Moving information tokens around the ring — agents carrying the work between departments */}
            {!reduced &&
              [0, 1, 2].map((k) => (
                <circle key={k} r="4" fill="#356b91" stroke="#ffffff" strokeWidth="1.5">
                  <animateMotion dur="14s" repeatCount="indefinite" begin={`${-k * 4.6}s`} rotate="auto">
                    <mpath href={`#${baseId}-ring`} />
                  </animateMotion>
                </circle>
              ))}

            {/* Core — the shared CANARES Factoryx record */}
            <circle cx={C} cy={C} r={CORE_R} fill="#ffffff" stroke="#dfe5ea" filter={`url(#${baseId}-core-lift)`} />
            <circle cx={C} cy={C} r={CORE_R - 12} fill="none" stroke="#c7d0d8" strokeDasharray="1 4" />
            <text
              x={C}
              y={C - 25}
              textAnchor="middle"
              fill="#101820"
              fontSize="16.5"
              letterSpacing="1.3"
              style={{ fontWeight: 780, fontStretch: '122%' }}
            >
              CANARES
            </text>
            <line x1={C - 16} y1={C - 13.5} x2={C + 16} y2={C - 13.5} stroke="#c7d0d8" strokeWidth="1" />
            <text x={C} y={C + 8} textAnchor="middle" fill="#24313d" fontSize="19" letterSpacing="-0.2" style={{ fontWeight: 460, fontStretch: '88%' }}>
              Factory
              <tspan fill="#f05a28" style={{ fontWeight: 700 }}>
                x
              </tspan>
            </text>
            <text x={C} y={C + 32} textAnchor="middle" fill="#526170" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" letterSpacing="0.6">
              SHARED RECORDS
            </text>
            <text x={C} y={C + 46} textAnchor="middle" fill="#526170" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" letterSpacing="0.6">
              WORKFLOWS · APPROVALS
            </text>

            {/* Department nodes — the active department (people lead) is orange */}
            {lifecycle.map((s, i) => {
              const p = polar(i);
              const on = i === active;
              return (
                <g key={s.id}>
                  {on && <circle cx={p.x} cy={p.y} r={NODE_R + 7} fill="none" stroke="#f05a28" strokeOpacity="0.35" strokeWidth="1" />}
                  {on && !reduced && <circle cx={p.x} cy={p.y} r={NODE_R} fill="none" stroke="#f05a28" strokeWidth="1.5" className="pulse-ring" />}
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={NODE_R}
                    fill={on ? '#cf4a1e' : '#ffffff'}
                    stroke={on ? '#cf4a1e' : '#c7d0d8'}
                    strokeWidth="1.2"
                    filter={`url(#${baseId}-lift)`}
                  />
                  <text
                    x={p.x}
                    y={p.y}
                    dy="0.36em"
                    textAnchor="middle"
                    fontSize="13"
                    className="max-sm:text-[18px]"
                    fontFamily="IBM Plex Mono, monospace"
                    fontWeight="500"
                    fill={on ? '#ffffff' : '#24313d'}
                    letterSpacing="1"
                  >
                    {s.code}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Accessible, positioned controls over the SVG nodes */}
          <div role="tablist" aria-label="Manufacturing departments" aria-orientation="horizontal" className="absolute inset-0">
            {lifecycle.map((s, i) => {
              const p = polar(i);
              const on = i === active;
              return (
                <button
                  key={s.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  role="tab"
                  type="button"
                  id={`${baseId}-tab-${s.id}`}
                  aria-selected={on}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => select(i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
                  style={{
                    left: `${(p.x / SIZE) * 100}%`,
                    top: `${(p.y / SIZE) * 100}%`,
                    width: `${((NODE_R * 2 + 8) / SIZE) * 100}%`,
                    height: `${((NODE_R * 2 + 8) / SIZE) * 100}%`,
                  }}
                >
                  <span className="sr-only">{s.name}</span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'pointer-events-none absolute left-1/2 top-[calc(100%+0.15rem)] -translate-x-1/2 whitespace-nowrap rounded-[3px] px-1.5 py-0.5 text-[clamp(0.68rem,1.4vw,0.88rem)] font-semibold leading-tight ring-1 ring-inset transition-colors',
                      on
                        ? 'bg-ink-950 text-white ring-ink-950'
                        : 'bg-white text-ink-800 shadow-hair ring-line group-hover:text-ink-950 group-hover:ring-line-strong',
                    )}
                  >
                    {s.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Legend — colour is never the only cue: shape and position carry the same meaning */}
        <div aria-hidden="true" className="label-mono mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-steel-500">
          <span className="inline-flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-signal-600 ring-[3px] ring-signal/20" />
            Department in focus · people lead
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="relative h-px w-6 bg-blue">
              <span className="absolute left-1/2 top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white bg-blue" />
            </span>
            Information flow · agents deliver
          </span>
        </div>
      </div>

      {/* Detail panel */}
      <div className="lg:col-span-5">
        <div className="overflow-hidden rounded-[10px] border border-line bg-white shadow-card">
          <div
            id={`${baseId}-panel`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${stage.id}`}
            aria-live="polite"
            className="relative p-6 sm:p-8"
          >
            <div key={stage.id} className="page-enter">
              <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-2 text-steel-600">
                <span className="text-signal-700">{String(active + 1).padStart(2, '0')} / 08</span>
                <span className="h-px w-8 bg-signal/60" aria-hidden="true" />
                <span>{stage.role}</span>
              </p>
              <Heading className="heading-lg mt-4 text-ink-950">{stage.name}</Heading>
              <p className="mt-4 text-[1.02rem] leading-relaxed text-ink-700">{stage.summary}</p>

              <div className="mt-7 grid gap-px overflow-hidden rounded-[6px] border border-line bg-line sm:grid-cols-2">
                <div className="bg-ivory p-4">
                  <p className="label-mono mb-2.5 flex items-center gap-1.5 text-steel-500">
                    <ArrowDownLeft className="size-3.5 text-blue" aria-hidden="true" /> Receives
                  </p>
                  <ul className="space-y-1.5 text-sm leading-snug text-ink-800">
                    {stage.receives.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </div>
                <div className="bg-ivory p-4">
                  <p className="label-mono mb-2.5 flex items-center gap-1.5 text-steel-500">
                    <ArrowUpRight className="size-3.5 text-blue" aria-hidden="true" /> Hands off
                  </p>
                  <ul className="space-y-1.5 text-sm leading-snug text-ink-800">
                    {stage.handsOff.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-7">
                <p className="label-mono mb-2.5 text-steel-500">Connected processes</p>
                <ul className="flex flex-wrap gap-1.5">
                  {stage.processes.map((p) => (
                    <li key={p} className="rounded-[3px] border border-line bg-white px-2 py-1 text-[0.8rem] text-ink-800">
                      {p}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 border-t border-line pt-6">
                <p className="label-mono mb-2.5 text-steel-500">Business benefit</p>
                <ul className="space-y-1.5">
                  {stage.benefits.map((b) => (
                    <li key={b} className="flex gap-2.5 text-[0.95rem] text-ink-900">
                      <span className="mt-2.5 h-px w-3 shrink-0 bg-signal" aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2">
                {stage.modules.map((slug) => {
                  const m = moduleBySlug(slug);
                  if (!m) return null;
                  return (
                    <Link key={slug} to={`/modules/${slug}`} className="link-arrow text-sm text-ink-950">
                      <span className="font-mono text-xs text-signal-700">{m.number}</span> {m.name} <ArrowRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 border-t border-line bg-ivory px-3 py-2.5 sm:px-5">
            <button type="button" onClick={() => select(prev)} className="label-mono rounded-sm px-2 py-1.5 text-steel-600 transition-colors hover:text-ink-950">
              ← {lifecycle[prev].name}
            </button>
            <span className="h-3 w-px bg-line-strong" aria-hidden="true" />
            <button type="button" onClick={() => select(next)} className="label-mono rounded-sm px-2 py-1.5 text-steel-600 transition-colors hover:text-ink-950">
              {lifecycle[next].name} →
            </button>
            {!reduced && (
              <button
                type="button"
                onClick={() => setPlaying((v) => !v)}
                className="ml-auto inline-flex items-center gap-2 rounded-sm px-2 py-1.5 text-steel-600 transition-colors hover:text-ink-950"
                aria-label={playing ? 'Pause the department tour' : 'Play the department tour'}
              >
                {playing ? <Pause className="size-3.5" aria-hidden="true" /> : <Play className="size-3.5" aria-hidden="true" />}
                <span className="label-mono">{playing ? 'Pause tour' : 'Play tour'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
