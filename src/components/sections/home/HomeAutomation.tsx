import { Link } from 'react-router';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { KindTag } from '../../ui/KindTag';
import { AutomationFlow } from '../../visuals/AutomationFlow';
import { automationKinds, humanKinds } from '../../../content/automationKinds';
import { cn } from '../../../lib/cn';

const sides = [
  {
    id: 'human',
    lead: 'Human mind leads',
    title: 'People set direction, decide and approve.',
    kinds: humanKinds,
    rule: 'bg-signal',
    dot: 'rounded-[2px] bg-signal',
    examples: ['Releasing designs, drawings and BOMs', 'Confirming orders and setting priorities', 'Recording inspections and rework decisions', 'Approving purchases, production and dispatch'],
  },
  {
    id: 'agent',
    lead: 'Agents deliver',
    title: 'Agents carry out the routine work between departments.',
    kinds: ['scheduled', 'rule', 'ai'] as const,
    rule: 'bg-blue',
    dot: 'rounded-full bg-blue',
    examples: ['Hourly stock checks and indents', 'Work orders from confirmed sales orders', 'An NCR the moment an inspection fails', 'Daily packing slips and invoice posting to Tally'],
  },
] as const;

/** Section 6 — the brand story, "Human mind leads. Agents deliver.", with the automation workflows (Experience C). */
export function HomeAutomation() {
  return (
    <section className="relative overflow-hidden border-t border-line bg-ivory py-24 sm:py-32 lg:py-40" aria-labelledby="automation-heading">
      <div className="container-x">
        <header className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-6 flex items-center gap-3 text-steel-600" data-reveal>
              <span className="text-signal-700">05</span>
              <span aria-hidden="true" className="h-px w-8 bg-signal/60" />
              <span>The CANARES Factoryx philosophy</span>
            </p>
            <h2 id="automation-heading" className="display-lg text-ink-950" data-reveal>
              <span className="block">Human mind leads.</span>
              <span className="block text-blue">Agents deliver.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-2" data-reveal data-reveal-delay="0.1">
            <p className="lede text-pretty text-steel-600">
              People bring the judgement: the direction, the decisions and the approvals. Agents — scheduled workflows and rule-based automation — take over the repetitive
              coordination between departments: checking, raising, routing, posting and notifying.
            </p>
          </div>
        </header>

        {/* Leads / delivers diagram */}
        <div className="mt-16 grid lg:mt-20 lg:grid-cols-[minmax(0,1fr)_9.5rem_minmax(0,1fr)]" data-reveal>
          {sides.map((side, si) => (
            <div
              key={side.id}
              className={cn('relative border border-line bg-white p-6 sm:p-8 lg:p-10', si === 0 ? 'order-1 lg:col-start-1' : 'order-3 lg:col-start-3', 'lg:row-start-1')}
            >
              <span aria-hidden="true" className={cn('absolute inset-x-0 top-0 h-[3px]', side.rule)} />
              <p className="label-mono flex items-center gap-2.5 text-steel-500">
                <span aria-hidden="true" className={cn('size-2', side.dot)} />
                {side.lead}
              </p>
              <h3 className="heading-md mt-4 max-w-sm text-ink-950">{side.title}</h3>

              <ul className="mt-7 divide-y divide-line border-y border-line">
                {side.kinds.map((k) => (
                  <li key={k} className="py-4">
                    <KindTag kind={k} long />
                    <p className="mt-2.5 text-[0.95rem] leading-relaxed text-ink-700">{automationKinds[k].description}</p>
                  </li>
                ))}
              </ul>

              <p className="label-mono mt-7 text-steel-500">For example</p>
              <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                {side.examples.map((ex) => (
                  <li key={ex} className="flex gap-2.5 text-[0.92rem] leading-snug text-ink-800">
                    <span aria-hidden="true" className={cn('mt-[0.45rem] size-1.5 shrink-0', side.dot)} />
                    {ex}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Hand-off spine */}
          <div aria-hidden="true" className="relative order-2 flex items-center justify-center py-5 lg:col-start-2 lg:row-start-1 lg:py-0">
            <div className="absolute inset-y-0 left-1/2 w-px bg-line-strong lg:inset-x-0 lg:inset-y-auto lg:left-0 lg:top-1/2 lg:h-px lg:w-auto" />
            <div className="relative flex flex-row gap-2 lg:flex-col lg:gap-3">
              <span className="flex items-center gap-1.5 rounded-[3px] border border-signal/40 bg-white px-2.5 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-signal-700">
                Direction <ArrowRight className="size-3 rotate-90 lg:rotate-0" />
              </span>
              <span className="flex items-center gap-1.5 rounded-[3px] border border-blue/40 bg-white px-2.5 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-blue-700">
                <ArrowLeft className="size-3 rotate-90 lg:rotate-0" /> Results
              </span>
            </div>
          </div>
        </div>

        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-steel-600" data-reveal>
          Every step on this site is labelled by how it works. The workflows below are scheduled and rule-based automation with human approvals — we do not describe
          them as AI. Where AI is used, it prepares work for a person to review and is labelled as an AI agent.
        </p>

        <div className="mt-16 border-t border-line pt-14 lg:mt-20">
          <p className="label-mono mb-8 flex items-center gap-3 text-steel-500">
            <span aria-hidden="true" className="h-px w-8 bg-blue" />
            Watch the hand-offs in six real workflows
          </p>
          <AutomationFlow ids={['hourly-procurement', 'work-orders', 'ncr-rework', 'packing-slips', 'tally-sync', 'lead-assignment']} />
        </div>

        <div className="mt-14 border-t border-line pt-8">
          <Link to="/automation" className="link-arrow text-ink-950">
            See all twelve automation workflows <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
