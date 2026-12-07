import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router';
import { ArrowRight, Building2, Check, Pause, Play, RotateCcw } from 'lucide-react';
import { automations as allAutomations, type Actor, type Automation, type FlowStep } from '../../content/automations';
import { automationKinds, automationKindOrder, type AutomationKind } from '../../content/automationKinds';
import { moduleBySlug } from '../../content/modules';
import { KindTag, kindIcons } from '../ui/KindTag';
import { useInView } from '../../hooks/useInView';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { cn } from '../../lib/cn';

/** Swimlanes follow who actually performs each step. */
const lanes: { actor: Actor; title: string; sub: string; dot: string }[] = [
  { actor: 'person', title: 'People', sub: 'Human mind leads', dot: 'bg-signal' },
  { actor: 'system', title: 'Agents', sub: 'Agents deliver', dot: 'bg-blue' },
  { actor: 'external', title: 'Partners', sub: 'Suppliers & customers', dot: 'bg-steel-400' },
];

const actorLabel: Record<Actor, string> = {
  person: 'Your team',
  system: 'CANARES Factoryx',
  external: 'Supplier / customer',
};

/** A person's step without an approval is a human decision; system and external steps keep their own label. */
function stepKind(s: FlowStep): AutomationKind | undefined {
  if (s.kind) return s.kind;
  if (s.actor === 'person') return 'decision';
  return undefined;
}

type Family = 'human' | 'agent' | 'external';
function familyOf(s: FlowStep): Family {
  if (s.actor === 'external') return 'external';
  return s.actor === 'person' ? 'human' : 'agent';
}

const familyStyle: Record<Family, { border: string; ring: string; chip: string; pulse: string }> = {
  human: { border: 'border-signal/55', ring: 'ring-signal/20', chip: 'bg-signal-soft text-signal-700', pulse: 'ring-signal' },
  agent: { border: 'border-blue/50', ring: 'ring-blue/20', chip: 'bg-blue-soft text-blue-700', pulse: 'ring-blue' },
  external: { border: 'border-steel-300', ring: 'ring-steel-300/40', chip: 'bg-ivory text-ink-700', pulse: 'ring-steel-400' },
};

interface AutomationFlowProps {
  ids?: string[];
  /** @deprecated Single light theme; ignored. */
  tone?: 'light' | 'dark';
  showComparison?: boolean;
}

/**
 * Experience C — "Human mind leads. Agents deliver." as a working diagram.
 * Each workflow is drawn as swimlanes: people (decisions and approval checkpoints) above agents
 * (scheduled and rule-based automation; AI agents where used), with suppliers and customers below
 * when they take part. Steps advance with a connector that shows work passing between lanes.
 */
export function AutomationFlow({ ids, showComparison = true }: AutomationFlowProps) {
  const list: Automation[] = ids ? ids.map((id) => allAutomations.find((a) => a.id === id)).filter((a): a is Automation => Boolean(a)) : allAutomations;
  const [selected, setSelected] = useState(0);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [tour, setTour] = useState(true);
  const reduced = usePrefersReducedMotion();
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.3 });
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const flow = list[selected];
  const total = flow.steps.length;

  useEffect(() => {
    setStep(reduced ? total - 1 : 0);
  }, [selected, reduced, total]);

  useEffect(() => {
    if (!playing || reduced || !inView) return;
    const t = window.setInterval(() => {
      setStep((s) => (s >= total - 1 ? s : s + 1));
    }, 1300);
    return () => window.clearInterval(t);
  }, [playing, reduced, inView, total, selected]);

  // After finishing a flow, pause briefly then move to the next one while the tour is playing.
  useEffect(() => {
    if (!tour || !playing || reduced || !inView || step < total - 1) return;
    const t = window.setTimeout(() => setSelected((i) => (i + 1) % list.length), 4200);
    return () => window.clearTimeout(t);
  }, [step, total, tour, playing, reduced, inView, list.length]);

  const choose = (i: number) => {
    setSelected(i);
    setTour(false);
    setPlaying(true);
    setStep(reduced ? list[i].steps.length - 1 : 0);
  };

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const keys: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    let next = -1;
    if (e.key in keys) next = (i + keys[e.key] + list.length) % list.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = list.length - 1;
    if (next < 0) return;
    e.preventDefault();
    choose(next);
    tabRefs.current[next]?.focus();
  };

  const usedLanes = lanes.filter((l) => flow.steps.some((s) => s.actor === l.actor));
  const laneIndex = (a: Actor) => usedLanes.findIndex((l) => l.actor === a);
  const active = flow.steps[step];
  const activeKind = stepKind(active);

  // Connector geometry in a 100-units-per-cell coordinate space (scaled with non-scaling strokes).
  const W = total * 100;
  const H = usedLanes.length * 100;
  const point = (i: number) => ({ x: i * 100 + 50, y: laneIndex(flow.steps[i].actor) * 100 + 50 });

  return (
    <div ref={ref} className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Flow list */}
      <div className="lg:col-span-4">
        <p className="label-mono mb-3 text-steel-500">Select a workflow</p>
        <div role="tablist" aria-label="Automation workflows" aria-orientation="vertical" className="border-t border-line">
          {list.map((a, i) => {
            const on = i === selected;
            return (
              <button
                key={a.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                role="tab"
                type="button"
                id={`${baseId}-tab-${a.id}`}
                aria-selected={on}
                aria-controls={`${baseId}-panel`}
                tabIndex={on ? 0 : -1}
                onClick={() => choose(i)}
                onKeyDown={(e) => onTabKey(e, i)}
                className={cn('group relative flex w-full items-center justify-between gap-4 border-b border-line py-3.5 text-left transition-colors', on ? 'bg-white' : 'hover:bg-white/70')}
              >
                <span
                  aria-hidden="true"
                  className={cn('absolute left-0 top-0 h-full w-[3px] origin-top bg-signal transition-transform duration-500', on ? 'scale-y-100' : 'scale-y-0')}
                />
                <span className={cn('pl-4 font-semibold transition-colors', on ? 'text-ink-950' : 'text-ink-700 group-hover:text-ink-950')}>{a.title}</span>
                <span className="pr-3 font-mono text-[0.68rem] text-steel-500">{String(i + 1).padStart(2, '0')}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Visualisation */}
      <div className="min-w-0 lg:col-span-8">
        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${flow.id}`}
          className="relative overflow-hidden rounded-[10px] border border-line bg-white shadow-card"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line px-5 py-5 sm:px-7">
            <div>
              <p className="label-mono text-steel-500">Trigger · {flow.trigger}</p>
              <h3 className="heading-md mt-2 text-ink-950">{flow.title}</h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {flow.kinds.map((k) => (
                <KindTag key={k} kind={k} />
              ))}
            </div>
          </div>

          {/* Swimlane diagram */}
          <div className="relative overflow-x-auto">
            <div
              className="relative"
              style={{
                display: 'grid',
                gridTemplateColumns: `7.5rem repeat(${total}, minmax(0, 1fr))`,
                gridTemplateRows: `repeat(${usedLanes.length}, 7.25rem)`,
                minWidth: `calc(7.5rem + ${total} * 6.4rem)`,
              }}
            >
              {usedLanes.map((l, li) => (
                <div
                  key={l.actor}
                  className={cn('flex items-center border-line', li > 0 && 'border-t', li % 2 === 0 ? 'bg-ivory' : 'bg-white')}
                  style={{ gridColumn: '1 / -1', gridRow: li + 1 }}
                >
                  <div className="flex h-full w-[7.5rem] shrink-0 flex-col justify-center border-r border-line px-3">
                    <span className="flex items-start gap-2 text-[0.78rem] font-semibold leading-tight text-ink-900">
                      <span aria-hidden="true" className={cn('mt-[0.3rem] size-2 shrink-0 rounded-full', l.dot)} />
                      {l.title}
                    </span>
                    <span className="mt-1.5 font-mono text-[0.58rem] uppercase leading-snug tracking-[0.08em] text-steel-500">{l.sub}</span>
                  </div>
                </div>
              ))}

              {/* Connectors */}
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0"
                style={{ left: '7.5rem', width: 'calc(100% - 7.5rem)', height: '100%' }}
                viewBox={`0 0 ${W} ${H}`}
                preserveAspectRatio="none"
              >
                {flow.steps.slice(0, -1).map((_, i) => {
                  const a = point(i);
                  const b = point(i + 1);
                  const mx = (a.x + b.x) / 2;
                  const d = a.y === b.y ? `M${a.x} ${a.y} H${b.x}` : `M${a.x} ${a.y} H${mx} V${b.y} H${b.x}`;
                  const done = i < step;
                  return (
                    <g key={i}>
                      <path d={d} fill="none" stroke="#c7d0d8" strokeWidth={1.5} strokeDasharray="4 5" vectorEffect="non-scaling-stroke" />
                      {done && (
                        <path
                          d={d}
                          fill="none"
                          stroke={familyOf(flow.steps[i + 1]) === 'human' ? '#f05a28' : '#356b91'}
                          strokeWidth={2}
                          vectorEffect="non-scaling-stroke"
                          className={cn(i === step - 1 && !reduced && 'flow-dash')}
                        />
                      )}
                    </g>
                  );
                })}
              </svg>

              {/* Step nodes */}
              <ol className="contents" aria-label={`${flow.title} steps`}>
                {flow.steps.map((s, i) => {
                  const state = i < step ? 'done' : i === step ? 'active' : 'pending';
                  const fam = familyOf(s);
                  const st = familyStyle[fam];
                  const k = stepKind(s);
                  const Icon = k ? kindIcons[k] : Building2;
                  return (
                    <li
                      key={`${i}-${s.label}`}
                      className="relative z-10 flex items-center justify-center px-1.5"
                      style={{ gridColumn: i + 2, gridRow: laneIndex(s.actor) + 1 }}
                      aria-current={state === 'active' ? 'step' : undefined}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setStep(i);
                          setPlaying(false);
                          setTour(false);
                        }}
                        className={cn(
                          'relative flex w-full max-w-[7.75rem] flex-col items-center gap-1.5 rounded-[8px] border bg-white px-1.5 pb-2 pt-2.5 text-center transition-all duration-500',
                          state === 'pending' ? 'border-dashed border-line-strong hover:border-ink-900/40' : st.border,
                          state === 'active' && cn('shadow-pop ring-4', st.ring),
                        )}
                        aria-label={`Step ${i + 1}: ${s.label} — ${k ? automationKinds[k].label : actorLabel[s.actor]}`}
                      >
                        <span className={cn('relative flex size-7 items-center justify-center rounded-full', state === 'pending' ? 'bg-ivory text-steel-500' : st.chip)}>
                          <Icon className="size-3.5" aria-hidden="true" />
                          {state === 'done' && (
                            <span className="absolute -right-1 -top-1 flex size-3.5 items-center justify-center rounded-full bg-ink-900 text-white">
                              <Check className="size-2.5" strokeWidth={3} aria-hidden="true" />
                            </span>
                          )}
                        </span>
                        <span className={cn('text-[0.68rem] font-semibold leading-tight', state === 'pending' ? 'text-steel-600' : 'text-ink-900')}>{s.label}</span>
                        {state === 'active' && !reduced && <span className={cn('blink-soft absolute inset-0 rounded-[8px] ring-2', st.pulse)} aria-hidden="true" />}
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          {/* Active step detail */}
          <div className="grid gap-4 px-5 pb-2 pt-6 sm:grid-cols-[1fr_auto] sm:items-start sm:px-7" aria-live="polite">
            <div key={`${flow.id}-${step}`} className="page-enter">
              <p className="label-mono text-steel-500">
                Step {step + 1} of {total} · {actorLabel[active.actor]}
              </p>
              <p className="mt-1.5 text-lg font-semibold text-ink-950">{active.label}</p>
              <p className="mt-1 text-[0.95rem] text-ink-700">{active.detail}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
              {activeKind ? (
                <KindTag kind={activeKind} long />
              ) : (
                <span className="kind-tag bg-ivory text-ink-700 ring-1 ring-inset ring-line">
                  <Building2 className="size-3" aria-hidden="true" /> {actorLabel[active.actor]}
                </span>
              )}
            </div>
          </div>

          {/* Controls + legend */}
          <div className="flex flex-wrap items-center gap-x-1 gap-y-3 px-4 pb-5 pt-3 sm:px-6">
            {!reduced && (
              <button
                type="button"
                onClick={() => setPlaying((v) => !v)}
                className="inline-flex items-center gap-2 rounded-[4px] px-2 py-1.5 text-sm text-ink-700 hover:bg-ivory hover:text-ink-950"
                aria-label={playing ? 'Pause workflow animation' : 'Play workflow animation'}
              >
                {playing ? <Pause className="size-3.5" aria-hidden="true" /> : <Play className="size-3.5" aria-hidden="true" />}
                <span className="label-mono">{playing ? 'Pause' : 'Play'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setStep(0);
                setPlaying(!reduced);
              }}
              className="inline-flex items-center gap-2 rounded-[4px] px-2 py-1.5 text-sm text-ink-700 hover:bg-ivory hover:text-ink-950"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              <span className="label-mono">Replay</span>
            </button>
            <span className="flex w-full flex-wrap items-center gap-1.5 sm:ml-auto sm:w-auto" aria-label="Legend">
              {automationKindOrder
                .filter((k) => k !== 'ai')
                .map((k) => (
                  <KindTag key={k} kind={k} />
                ))}
            </span>
          </div>
        </div>

        {showComparison && (
          <div className="mt-6 grid overflow-hidden rounded-[10px] border border-line sm:grid-cols-2" key={flow.id}>
            <div className="bg-ivory p-5 sm:p-6">
              <p className="label-mono text-steel-500">Traditional approach</p>
              <p className="mt-2.5 text-[0.95rem] leading-relaxed text-ink-700">{flow.traditional}</p>
            </div>
            <div className="relative border-t border-line bg-white p-5 sm:border-l sm:border-t-0 sm:p-6">
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-signal" />
              <p className="label-mono text-signal-700">With CANARES Factoryx</p>
              <p className="mt-2.5 text-[0.95rem] leading-relaxed text-ink-800">{flow.withCanares}</p>
              <p className="mt-4 border-t border-line pt-4 text-[0.95rem] font-semibold text-ink-950">{flow.value}</p>
            </div>
          </div>
        )}

        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
          {flow.modules.map((slug) => {
            const m = moduleBySlug(slug);
            if (!m) return null;
            return (
              <Link key={slug} to={`/modules/${slug}`} className="link-arrow text-sm text-ink-800">
                <span className="font-mono text-xs text-signal-700">{m.number}</span> {m.name}
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
