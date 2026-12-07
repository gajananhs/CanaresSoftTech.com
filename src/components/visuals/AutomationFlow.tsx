import { useEffect, useId, useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, Building2, Check, Cpu, Pause, Play, RotateCcw, User } from 'lucide-react';
import { automations as allAutomations, type Actor, type Automation } from '../../content/automations';
import { moduleBySlug } from '../../content/modules';
import { KindTag } from '../ui/KindTag';
import { useInView } from '../../hooks/useInView';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { cn } from '../../lib/cn';

const actorMeta: Record<Actor, { icon: typeof Cpu; label: string }> = {
  system: { icon: Cpu, label: 'CANARES ERP' },
  person: { icon: User, label: 'Your team' },
  external: { icon: Building2, label: 'Supplier / customer' },
};

interface AutomationFlowProps {
  ids?: string[];
  tone?: 'light' | 'dark';
  showComparison?: boolean;
}

/**
 * Experience C — automation workflow visualisation.
 * Steps advance with status indicators; every step is labelled by actor and by how it works.
 */
export function AutomationFlow({ ids, tone = 'light', showComparison = true }: AutomationFlowProps) {
  const list: Automation[] = ids ? ids.map((id) => allAutomations.find((a) => a.id === id)).filter((a): a is Automation => Boolean(a)) : allAutomations;
  const [selected, setSelected] = useState(0);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [tour, setTour] = useState(true);
  const reduced = usePrefersReducedMotion();
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.3 });
  const baseId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const flow = list[selected];
  const dark = tone === 'dark';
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

  const active = flow.steps[step];
  const ActiveActor = actorMeta[active.actor].icon;

  return (
    <div ref={ref} className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      {/* Flow list */}
      <div className="lg:col-span-4">
        <p className={cn('label-mono mb-3', dark ? 'text-steel-400' : 'text-steel-500')}>Select a workflow</p>
        <div role="tablist" aria-label="Automation workflows" aria-orientation="vertical" className={cn('border-t', dark ? 'border-white/10' : 'border-ink-900/10')}>
          {list.map((a, i) => {
            const on = i === selected;
            return (
              <button
                key={a.id}
                role="tab"
                type="button"
                id={`${baseId}-tab-${a.id}`}
                aria-selected={on}
                aria-controls={`${baseId}-panel`}
                onClick={() => choose(i)}
                className={cn(
                  'group relative flex w-full items-center justify-between gap-4 border-b py-3.5 text-left transition-colors',
                  dark ? 'border-white/10' : 'border-ink-900/10',
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn('absolute left-0 top-0 h-full w-0.5 origin-top bg-signal transition-transform duration-500', on ? 'scale-y-100' : 'scale-y-0')}
                />
                <span className={cn('pl-4 font-semibold transition-colors', on ? (dark ? 'text-white' : 'text-ink-950') : dark ? 'text-steel-300 group-hover:text-white' : 'text-ink-600 group-hover:text-ink-950')}>
                  {a.title}
                </span>
                <span className={cn('font-mono text-[0.68rem]', dark ? 'text-steel-500' : 'text-steel-500')}>{String(i + 1).padStart(2, '0')}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Visualisation */}
      <div className="lg:col-span-8">
        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${flow.id}`}
          className={cn('relative overflow-hidden rounded-[4px] p-5 sm:p-8', dark ? 'bg-ink-850 ring-1 ring-white/10' : 'bg-white ring-1 ring-ink-900/10')}
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className={cn('label-mono', dark ? 'text-steel-400' : 'text-steel-500')}>Trigger · {flow.trigger}</p>
              <h3 className={cn('heading-md mt-2', dark ? 'text-white' : 'text-ink-950')}>{flow.title}</h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {flow.kinds.map((k) => (
                <KindTag key={k} kind={k} tone={dark ? 'dark' : 'light'} />
              ))}
            </div>
          </div>

          {/* Track */}
          <ol className="relative mt-8 grid gap-0 sm:mt-10" style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }} aria-label={`${flow.title} steps`}>
            {flow.steps.map((s, i) => {
              const state = i < step ? 'done' : i === step ? 'active' : 'pending';
              const Icon = actorMeta[s.actor].icon;
              return (
                <li key={s.label} className="relative flex flex-col items-center text-center" aria-current={state === 'active' ? 'step' : undefined}>
                  {/* connector */}
                  {i < total - 1 && (
                    <span aria-hidden="true" className={cn('absolute left-1/2 top-[1.1rem] h-px w-full', dark ? 'bg-white/12' : 'bg-ink-900/12')}>
                      <span
                        className="absolute inset-y-0 left-0 bg-signal transition-[width] duration-[1100ms] ease-[var(--ease-in-out-quart)]"
                        style={{ width: i < step ? '100%' : '0%' }}
                      />
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setStep(i);
                      setPlaying(false);
                      setTour(false);
                    }}
                    className={cn(
                      'relative z-10 flex size-9 items-center justify-center rounded-full transition-all duration-500',
                      state === 'done' && 'bg-signal text-ink-950',
                      state === 'active' && (dark ? 'bg-white text-ink-950 ring-4 ring-signal/40' : 'bg-ink-950 text-white ring-4 ring-signal/30'),
                      state === 'pending' && (dark ? 'bg-ink-800 text-steel-400 ring-1 ring-white/15' : 'bg-paper text-steel-400 ring-1 ring-ink-900/15'),
                    )}
                    aria-label={`Step ${i + 1}: ${s.label}`}
                  >
                    {state === 'done' ? <Check className="size-4" strokeWidth={2.5} aria-hidden="true" /> : <Icon className="size-4" aria-hidden="true" />}
                    {state === 'active' && !reduced && <span className="absolute inset-0 rounded-full ring-2 ring-signal blink-soft" aria-hidden="true" />}
                  </button>
                  <span
                    className={cn(
                      'mt-3 hidden px-1 text-[0.72rem] font-medium leading-tight sm:block',
                      state === 'pending' ? (dark ? 'text-steel-500' : 'text-steel-400') : dark ? 'text-white' : 'text-ink-900',
                    )}
                  >
                    {s.label}
                  </span>
                </li>
              );
            })}
          </ol>

          {/* Active step detail */}
          <div className={cn('mt-8 grid gap-4 border-t pt-6 sm:grid-cols-[1fr_auto] sm:items-start', dark ? 'border-white/10' : 'border-ink-900/10')} aria-live="polite">
            <div key={`${flow.id}-${step}`} className="page-enter">
              <p className={cn('label-mono', dark ? 'text-steel-400' : 'text-steel-500')}>
                Step {step + 1} of {total}
              </p>
              <p className={cn('mt-1.5 text-lg font-semibold', dark ? 'text-white' : 'text-ink-950')}>{active.label}</p>
              <p className={cn('mt-1 text-[0.95rem]', dark ? 'text-steel-300' : 'text-ink-700')}>{active.detail}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
              <span className={cn('inline-flex items-center gap-1.5 text-[0.8rem]', dark ? 'text-steel-200' : 'text-ink-700')}>
                <ActiveActor className="size-3.5" aria-hidden="true" /> {actorMeta[active.actor].label}
              </span>
              {active.kind && <KindTag kind={active.kind} tone={dark ? 'dark' : 'light'} long />}
            </div>
          </div>

          {/* Controls */}
          <div className="mt-6 flex items-center gap-1">
            {!reduced && (
              <button
                type="button"
                onClick={() => setPlaying((v) => !v)}
                className={cn('inline-flex items-center gap-2 rounded-sm px-2 py-1.5 text-sm', dark ? 'text-steel-300 hover:text-white' : 'text-ink-600 hover:text-ink-950')}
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
              className={cn('inline-flex items-center gap-2 rounded-sm px-2 py-1.5 text-sm', dark ? 'text-steel-300 hover:text-white' : 'text-ink-600 hover:text-ink-950')}
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              <span className="label-mono">Replay</span>
            </button>
            <span className={cn('ml-auto hidden items-center gap-3 sm:flex', dark ? 'text-steel-500' : 'text-steel-500')}>
              {(Object.keys(actorMeta) as Actor[]).map((k) => {
                const Icon = actorMeta[k].icon;
                return (
                  <span key={k} className="label-mono inline-flex items-center gap-1">
                    <Icon className="size-3" aria-hidden="true" /> {actorMeta[k].label}
                  </span>
                );
              })}
            </span>
          </div>
        </div>

        {showComparison && (
          <div className="mt-6 grid gap-px overflow-hidden rounded-[4px] sm:grid-cols-2" key={flow.id}>
            <div className={cn('p-5 sm:p-6', dark ? 'bg-ink-800' : 'bg-paper-2')}>
              <p className={cn('label-mono', dark ? 'text-steel-400' : 'text-steel-500')}>Traditional approach</p>
              <p className={cn('mt-2.5 text-[0.95rem] leading-relaxed', dark ? 'text-steel-300' : 'text-ink-700')}>{flow.traditional}</p>
            </div>
            <div className={cn('p-5 sm:p-6', dark ? 'bg-ink-750' : 'bg-ink-900 text-white')}>
              <p className="label-mono text-signal">With CANARES ERP</p>
              <p className={cn('mt-2.5 text-[0.95rem] leading-relaxed', dark ? 'text-white' : 'text-steel-100')}>{flow.withCanares}</p>
              <p className={cn('mt-4 border-t pt-4 text-[0.95rem] font-semibold', dark ? 'border-white/10 text-white' : 'border-white/15 text-white')}>{flow.value}</p>
            </div>
          </div>
        )}

        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
          {flow.modules.map((slug) => {
            const m = moduleBySlug(slug);
            if (!m) return null;
            return (
              <Link key={slug} to={`/modules/${slug}`} className={cn('link-arrow text-sm', dark ? 'text-steel-200' : 'text-ink-800')}>
                <span className={cn('font-mono text-xs', dark ? 'text-signal' : 'text-signal-700')}>{m.number}</span> {m.name}
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
