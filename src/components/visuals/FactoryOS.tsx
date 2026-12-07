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
              <radialGradient id={`${baseId}-core`} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#1b2935" />
                <stop offset="100%" stopColor="#101922" />
              </radialGradient>
              <path id={`${baseId}-ring`} d={`M ${C} ${C - R} A ${R} ${R} 0 1 1 ${C - 0.01} ${C - R}`} />
            </defs>

            {/* Measurement rings — drafting texture */}
            <circle cx={C} cy={C} r={R + 54} fill="none" stroke="rgba(255,255,255,0.06)" strokeDasharray="2 6" />
            <circle cx={C} cy={C} r={R - 70} fill="none" stroke="rgba(255,255,255,0.05)" />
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
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth={i % 9 === 0 ? 1.2 : 0.6}
                />
              );
            })}

            {/* Spokes to the core */}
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
                  stroke={on ? '#7cc6d6' : 'rgba(255,255,255,0.14)'}
                  strokeWidth={on ? 1.6 : 1}
                  className={on && !reduced ? 'flow-dash' : undefined}
                  strokeDasharray={on ? undefined : '3 5'}
                />
              );
            })}

            {/* Ring arcs */}
            {lifecycle.map((s, i) => {
              const j = (i + 1) % lifecycle.length;
              const incoming = j === active;
              const outgoing = i === active;
              return (
                <path
                  key={s.id}
                  d={arcPath(i, j)}
                  fill="none"
                  stroke={outgoing ? '#f2581b' : incoming ? 'rgba(242,88,27,0.55)' : 'rgba(255,255,255,0.22)'}
                  strokeWidth={outgoing || incoming ? 2 : 1.2}
                  className={(outgoing || incoming) && !reduced ? 'flow-dash' : undefined}
                />
              );
            })}

            {/* Moving material/information tokens around the ring */}
            {!reduced &&
              [0, 1, 2].map((k) => (
                <circle key={k} r="3" fill="#f2581b">
                  <animateMotion dur="14s" repeatCount="indefinite" begin={`${-k * 4.6}s`} rotate="auto">
                    <mpath href={`#${baseId}-ring`} />
                  </animateMotion>
                </circle>
              ))}

            {/* Core */}
            <circle cx={C} cy={C} r={CORE_R} fill={`url(#${baseId}-core)`} stroke="rgba(255,255,255,0.16)" />
            <circle cx={C} cy={C} r={CORE_R - 12} fill="none" stroke="rgba(255,255,255,0.07)" strokeDasharray="1 4" />
            <text x={C} y={C - 22} textAnchor="middle" fill="#ffffff" fontSize="17" fontWeight="700" style={{ fontStretch: '115%' }} letterSpacing="1.5">
              CANARES
            </text>
            <text x={C} y={C - 2} textAnchor="middle" fill="#f2581b" fontSize="11" fontFamily="IBM Plex Mono, monospace" letterSpacing="3">
              ERP
            </text>
            <text x={C} y={C + 24} textAnchor="middle" fill="#a9b3bc" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" letterSpacing="0.6">
              SHARED RECORDS
            </text>
            <text x={C} y={C + 38} textAnchor="middle" fill="#a9b3bc" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" letterSpacing="0.6">
              WORKFLOWS · APPROVALS
            </text>

            {/* Node halos */}
            {lifecycle.map((s, i) => {
              const p = polar(i);
              const on = i === active;
              return (
                <g key={s.id}>
                  {on && !reduced && <circle cx={p.x} cy={p.y} r={NODE_R} fill="none" stroke="#f2581b" strokeWidth="1.5" className="pulse-ring" />}
                  <circle cx={p.x} cy={p.y} r={NODE_R} fill={on ? '#f2581b' : '#15212c'} stroke={on ? '#f2581b' : 'rgba(255,255,255,0.28)'} strokeWidth="1.2" />
                  <text
                    x={p.x}
                    y={p.y + 4}
                    textAnchor="middle"
                    fontSize="12"
                    fontFamily="IBM Plex Mono, monospace"
                    fontWeight="500"
                    fill={on ? '#070b0f' : '#ffffff'}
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
                      'pointer-events-none absolute left-1/2 top-[calc(100%+0.15rem)] -translate-x-1/2 whitespace-nowrap rounded-[2px] bg-ink-900/90 px-1.5 py-0.5 text-[clamp(0.66rem,1.4vw,0.88rem)] font-semibold transition-colors',
                      on ? 'text-white' : 'text-steel-300 group-hover:text-white',
                    )}
                  >
                    {s.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Detail panel */}
      <div className="lg:col-span-5">
        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${stage.id}`}
          aria-live="polite"
          className="relative"
        >
          <div key={stage.id} className="page-enter">
            <p className="eyebrow flex items-center gap-3 text-steel-400">
              <span className="text-signal">{String(active + 1).padStart(2, '0')} / 08</span>
              <span className="h-px w-8 bg-white/20" aria-hidden="true" />
              <span>{stage.role}</span>
            </p>
            <Heading className="heading-lg mt-4 text-white">{stage.name}</Heading>
            <p className="mt-4 text-[1.02rem] leading-relaxed text-steel-200">{stage.summary}</p>

            <div className="mt-7 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="label-mono mb-2.5 flex items-center gap-1.5 text-steel-400">
                  <ArrowDownLeft className="size-3.5 text-flux" aria-hidden="true" /> Receives
                </p>
                <ul className="space-y-1.5 text-sm text-steel-200">
                  {stage.receives.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="label-mono mb-2.5 flex items-center gap-1.5 text-steel-400">
                  <ArrowUpRight className="size-3.5 text-signal" aria-hidden="true" /> Hands off
                </p>
                <ul className="space-y-1.5 text-sm text-steel-200">
                  {stage.handsOff.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-7">
              <p className="label-mono mb-2.5 text-steel-400">Connected processes</p>
              <ul className="flex flex-wrap gap-1.5">
                {stage.processes.map((p) => (
                  <li key={p} className="rounded-[2px] border border-white/12 px-2 py-1 text-[0.8rem] text-steel-100">
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 border-t border-white/10 pt-6">
              <p className="label-mono mb-2.5 text-steel-400">Business benefit</p>
              <ul className="space-y-1.5">
                {stage.benefits.map((b) => (
                  <li key={b} className="flex gap-2.5 text-[0.95rem] text-white">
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
                  <Link key={slug} to={`/modules/${slug}`} className="link-arrow text-sm text-white">
                    <span className="font-mono text-xs text-signal">{m.number}</span> {m.name} <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-9 flex items-center gap-3 border-t border-white/10 pt-5">
          <button type="button" onClick={() => select(prev)} className="label-mono rounded-sm px-2 py-1.5 text-steel-300 hover:text-white">
            ← {lifecycle[prev].name}
          </button>
          <span className="h-3 w-px bg-white/15" aria-hidden="true" />
          <button type="button" onClick={() => select(next)} className="label-mono rounded-sm px-2 py-1.5 text-steel-300 hover:text-white">
            {lifecycle[next].name} →
          </button>
          {!reduced && (
            <button
              type="button"
              onClick={() => setPlaying((v) => !v)}
              className="ml-auto inline-flex items-center gap-2 rounded-sm px-2 py-1.5 text-steel-300 hover:text-white"
              aria-label={playing ? 'Pause the department tour' : 'Play the department tour'}
            >
              {playing ? <Pause className="size-3.5" aria-hidden="true" /> : <Play className="size-3.5" aria-hidden="true" />}
              <span className="label-mono">{playing ? 'Pause tour' : 'Play tour'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
