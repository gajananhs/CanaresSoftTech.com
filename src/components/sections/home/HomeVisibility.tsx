import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Gauge, CalendarCheck2, Users, FileBarChart } from 'lucide-react';
import { SectionHeader } from '../../ui/SectionHeader';
import { AppFrame } from '../../previews/AppFrame';
import { CeoDashboardView, DepartmentReportsView, OtdBoardView, ProductionMeetingView } from '../../previews/Screens';
import { PreviewNote } from '../../ui/PreviewNote';
import { getGsap } from '../../../lib/gsap';
import { cn } from '../../../lib/cn';

const views = [
  {
    id: 'ceo',
    icon: Gauge,
    name: 'CEO dashboard',
    who: 'Managing director · leadership',
    text: 'Orders, production, procurement and dispatch on one screen — the questions leadership asks every day, answered before they are asked.',
    actingAs: 'Managing Director',
    View: CeoDashboardView,
  },
  {
    id: 'otd',
    icon: CalendarCheck2,
    name: 'On-time delivery board',
    who: 'Sales · planning · production',
    text: 'Every open order against its promised date and its progress through the stages, so slippage is visible while it can still be recovered.',
    actingAs: 'Plant Head',
    View: OtdBoardView,
  },
  {
    id: 'meeting',
    icon: Users,
    name: 'Daily production meeting',
    who: 'Production managers · supervisors',
    text: 'Work orders by stage, yesterday’s output and today’s blockers — the morning meeting runs from the board, not from memory.',
    actingAs: 'Production Manager',
    View: ProductionMeetingView,
  },
  {
    id: 'reports',
    icon: FileBarChart,
    name: 'Daily department reports',
    who: 'Every department head',
    text: 'Each department’s day in one place: activity counted from the modules, plus the summary, blockers and plan written by the people responsible.',
    actingAs: 'Managing Director',
    View: DepartmentReportsView,
  },
];

/** Section 7 — factory-wide visibility. */
export function HomeVisibility() {
  const [active, setActive] = useState(0);
  const frameRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const view = views[active];

  /** Arrow keys, Home and End move between the view tabs (in addition to Tab + Enter/Space). */
  const onTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const n = views.length;
    let next: number | null = null;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (i + 1) % n;
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (i - 1 + n) % n;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = n - 1;
    if (next !== null) {
      e.preventDefault();
      setActive(next);
      tabRefs.current[next]?.focus();
    }
  };

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference) and (min-width: 1024px)', () => {
      gsap.fromTo(el, { y: 60 }, { y: -30, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.8 } });
    });
    return () => mm.revert();
  }, []);

  return (
    <section className="relative border-t border-line bg-mist py-24 sm:py-32 lg:py-40" aria-labelledby="visibility-heading">
      <div className="container-x">
        <SectionHeader
          index="06"
          eyebrow="Factory-wide visibility"
          title={<span id="visibility-heading">See the whole factory without walking it.</span>}
          lede="Dashboards draw on the work recorded in every module. Leadership, planners and supervisors see the same picture — at the level of detail each of them needs."
        />

        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="min-w-0 lg:col-span-4">
            <div role="tablist" aria-label="Visibility views" aria-orientation="vertical" className="space-y-1.5">
              {views.map((v, i) => {
                const Icon = v.icon;
                const on = i === active;
                return (
                  <button
                    key={v.id}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    role="tab"
                    type="button"
                    id={`vis-tab-${v.id}`}
                    aria-selected={on}
                    aria-controls="vis-panel"
                    onClick={() => setActive(i)}
                    onKeyDown={(e) => onTabKeyDown(e, i)}
                    className={cn(
                      'group relative w-full rounded-[8px] border p-5 text-left transition-[background-color,border-color,box-shadow] duration-300',
                      on ? 'border-line bg-white shadow-card' : 'border-transparent hover:border-line hover:bg-ivory',
                    )}
                  >
                    {on && <span aria-hidden="true" className="absolute -left-px bottom-5 top-5 w-[3px] rounded-r-full bg-signal" />}
                    <span className="flex items-center gap-3">
                      <span
                        className={cn(
                          'flex size-9 shrink-0 items-center justify-center rounded-[6px] border transition-colors',
                          on ? 'border-signal/30 bg-signal-soft text-signal-700' : 'border-line bg-white text-steel-500 group-hover:text-ink-800',
                        )}
                      >
                        <Icon className="size-[1.1rem]" aria-hidden="true" strokeWidth={1.7} />
                      </span>
                      <span className={cn('font-semibold', on ? 'text-ink-950' : 'text-ink-700 group-hover:text-ink-950')}>{v.name}</span>
                    </span>
                    <span className={cn('grid transition-[grid-template-rows] duration-500', on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
                      <span className="overflow-hidden">
                        <span className="label-mono mt-4 block text-steel-500">{v.who}</span>
                        <span className="mt-2 block text-[0.95rem] leading-relaxed text-ink-700">{v.text}</span>
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="min-w-0 lg:col-span-8">
            <div ref={frameRef} id="vis-panel" role="tabpanel" aria-labelledby={`vis-tab-${view.id}`}>
              <div key={view.id} className="page-enter">
                <AppFrame title={view.name} active="dashboards" actingAs={view.actingAs}>
                  <view.View />
                </AppFrame>
              </div>
              <PreviewNote className="mt-4" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
