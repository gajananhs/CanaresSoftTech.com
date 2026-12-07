import { useEffect, useRef, useState } from 'react';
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
  const view = views[active];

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
    <section className="bg-paper-2 py-24 sm:py-32 lg:py-40" aria-labelledby="visibility-heading">
      <div className="container-x">
        <SectionHeader
          index="06"
          eyebrow="Factory-wide visibility"
          title={<span id="visibility-heading">See the whole factory without walking it.</span>}
          lede="Dashboards draw on the work recorded in every module. Leadership, planners and supervisors see the same picture — at the level of detail each of them needs."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <div role="tablist" aria-label="Visibility views" aria-orientation="vertical" className="space-y-2">
              {views.map((v, i) => {
                const Icon = v.icon;
                const on = i === active;
                return (
                  <button
                    key={v.id}
                    role="tab"
                    type="button"
                    id={`vis-tab-${v.id}`}
                    aria-selected={on}
                    aria-controls="vis-panel"
                    onClick={() => setActive(i)}
                    className={cn(
                      'w-full rounded-[3px] p-5 text-left transition-all duration-300',
                      on ? 'bg-white shadow-[0_12px_30px_-18px_rgba(12,19,26,0.35)] ring-1 ring-ink-900/10' : 'hover:bg-white/50',
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <Icon className={cn('size-5', on ? 'text-signal-700' : 'text-steel-400')} aria-hidden="true" strokeWidth={1.7} />
                      <span className={cn('font-semibold', on ? 'text-ink-950' : 'text-ink-700')}>{v.name}</span>
                    </span>
                    <span className={cn('grid transition-[grid-template-rows] duration-500', on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
                      <span className="overflow-hidden">
                        <span className="label-mono mt-3 block text-steel-500">{v.who}</span>
                        <span className="mt-2 block text-[0.95rem] leading-relaxed text-ink-700">{v.text}</span>
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="lg:col-span-8">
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
