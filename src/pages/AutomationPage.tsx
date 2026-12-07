import { Link } from 'react-router';
import { ArrowDown, ArrowUp } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { CtaBand } from '../components/layout/CtaBand';
import { ButtonLink } from '../components/ui/ButtonLink';
import { SectionHeader } from '../components/ui/SectionHeader';
import { KindTag, kindIcons } from '../components/ui/KindTag';
import { AutomationFlow } from '../components/visuals/AutomationFlow';
import { automations } from '../content/automations';
import { automationKinds, humanKinds, type AutomationKind } from '../content/automationKinds';
import { moduleBySlug } from '../content/modules';
import { cn } from '../lib/cn';

const kindExamples: Record<AutomationKind, string[]> = {
  decision: ['Releasing designs, drawings and BOMs', 'Confirming orders and setting priorities', 'Recording inspections and rework', 'Reviewing the dashboard and acting'],
  approval: ['Multi-level purchase approvals', 'Electronic engineering approvals', 'Production approval', 'Leave and salary advance approvals'],
  ai: ['Labelled separately wherever it appears', 'Assists people; never acts unattended'],
  rule: ['Automatic NCR on a failed inspection', 'Automatic lead assignment', 'Invoice posting to Tally', 'Minimum-stock alerts and indents'],
  scheduled: ['Hourly automatic procurement', 'Daily automatic packing slips', 'Daily business and production alerts'],
};

const groups = [
  { id: 'human', lead: 'Human mind leads', who: 'Your team', kinds: humanKinds, rule: 'bg-signal', dot: 'rounded-[2px] bg-signal', icon: 'text-signal-700', span: 'lg:col-span-2' },
  { id: 'agent', lead: 'Agents deliver', who: 'CANARES Factoryx', kinds: ['scheduled', 'rule', 'ai'] as const, rule: 'bg-blue', dot: 'rounded-full bg-blue', icon: 'text-blue', span: 'lg:col-span-3' },
] as const;

const principles = [
  {
    title: 'Predictable where it matters',
    text: 'Procurement, quality and billing run on rules and schedules you can read and audit. The same input produces the same result, every time.',
  },
  {
    title: 'People keep the decisions',
    text: 'Automation prepares the work — the indent, the work order, the packing slip. Approvals stay with the people accountable for them, notified by email.',
  },
  {
    title: 'Every step on record',
    text: 'Automated or human, each step leaves a record: what was raised, who approved it, and how the supplier confirmed.',
  },
  {
    title: 'Labelled honestly',
    text: 'We describe automation by how it works. Scheduled and rule-based automation is never presented as artificial intelligence.',
  },
];

/** Hero aside: who does what, as a two-tier hand-off diagram. */
function HandoffDiagram() {
  return (
    <figure className="rounded-[10px] border border-line bg-white p-5 shadow-float sm:p-7">
      <figcaption className="label-mono text-steel-500">Who does what</figcaption>
      <div className="mt-5 border-l-[3px] border-signal pl-4 sm:pl-5">
        <p className="flex items-center gap-2 text-[0.95rem] font-semibold text-ink-950">
          <span aria-hidden="true" className="size-2 rounded-[2px] bg-signal" />
          Human mind leads
        </p>
        <p className="mt-1 text-sm text-ink-700">Sets direction, decides and approves.</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {humanKinds.map((k) => (
            <KindTag key={k} kind={k} long />
          ))}
        </div>
      </div>
      <div className="my-4 flex items-center gap-3 pl-1 sm:gap-4" aria-hidden="true">
        <span className="flex items-center gap-1 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-signal-700">
          <ArrowDown className="size-3" /> Direction
        </span>
        <span className="h-px flex-1 border-t border-dashed border-line-strong" />
        <span className="flex items-center gap-1 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-blue-700">
          <ArrowUp className="size-3" /> Results for review
        </span>
      </div>
      <div className="border-l-[3px] border-blue pl-4 sm:pl-5">
        <p className="flex items-center gap-2 text-[0.95rem] font-semibold text-ink-950">
          <span aria-hidden="true" className="size-2 rounded-full bg-blue" />
          Agents deliver
        </p>
        <p className="mt-1 text-sm text-ink-700">Check, raise, route, post and notify.</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {(['scheduled', 'rule', 'ai'] as const).map((k) => (
            <KindTag key={k} kind={k} long />
          ))}
        </div>
      </div>
    </figure>
  );
}

export default function AutomationPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'AI & Automation' }]}
        eyebrow="AI & Automation"
        title={
          <>
            Human mind leads. <span className="text-blue">Agents deliver.</span>
          </>
        }
        lede="People set the direction, make the decisions and approve. Agents — scheduled workflows and rule-based automation, with AI agents labelled wherever they are used — handle the repetitive work between departments: checking stock, raising indents, generating work orders, preparing packing slips, posting invoices and assigning leads."
        actions={
          <>
            <ButtonLink to="/contact">Book a demo</ButtonLink>
            <ButtonLink to="#workflows" variant="secondary" arrow={false}>
              Explore the workflows
            </ButtonLink>
          </>
        }
        aside={<HandoffDiagram />}
      />

      {/* Taxonomy */}
      <section className="bg-white py-24 sm:py-32" aria-labelledby="kinds-heading">
        <div className="container-x">
          <SectionHeader
            index="01"
            eyebrow="How the work is divided"
            title={<span id="kinds-heading">Five ways work gets done, always labelled.</span>}
            lede="Not every step is the same. To make it clear where people decide and what agents carry out on their own, every workflow step on this site carries one of these labels."
            align="split"
          />
          <div className="mt-16 grid lg:grid-cols-5">
            {groups.map((g, gi) => (
              <div key={g.id} className={cn('grid content-start', g.span, g.id === 'human' ? 'lg:grid-cols-2' : 'lg:grid-cols-3', gi > 0 && 'mt-12 lg:mt-0')}>
                <div className="relative col-span-full flex items-baseline justify-between gap-4 border-b border-line pb-4">
                  <span aria-hidden="true" className={cn('absolute -bottom-px left-0 h-[3px] w-full', g.rule, gi > 0 && 'lg:left-6 lg:w-[calc(100%-1.5rem)]')} />
                  <p className={cn('flex items-center gap-2.5 text-lg font-semibold tracking-tight text-ink-950', gi > 0 && 'lg:pl-6')}>
                    <span aria-hidden="true" className={cn('size-2.5', g.dot)} />
                    {g.lead}
                  </p>
                  <p className="label-mono text-steel-500">{g.who}</p>
                </div>
                {g.kinds.map((k, i) => {
                  const Icon = kindIcons[k];
                  const info = automationKinds[k];
                  return (
                    <div
                      key={k}
                      className={cn(
                        'row-span-3 grid grid-rows-subgrid border-b border-line py-8 lg:border-b-0 lg:px-6 lg:pb-2',
                        gi === 0 && i === 0 && 'lg:pl-0',
                        (gi > 0 || i > 0) && 'lg:border-l',
                      )}
                      data-reveal
                    >
                      <div>
                        <Icon className={cn('size-7', g.icon)} aria-hidden="true" strokeWidth={1.5} />
                        <h3 className="mt-6 text-xl font-semibold tracking-tight text-ink-950">{info.label}</h3>
                      </div>
                      <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-700">{info.description}</p>
                      <ul className="mt-6 space-y-1.5 border-t border-line pt-5">
                        {kindExamples[k].map((ex) => (
                          <li key={ex} className="flex gap-2.5 text-sm text-ink-800">
                            <span aria-hidden="true" className={cn('mt-[0.45rem] size-1.5 shrink-0', g.dot)} />
                            {ex}
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflows */}
      <section id="workflows" className="scroll-mt-20 border-t border-line bg-ivory py-24 sm:py-32" aria-labelledby="workflows-heading">
        <div className="container-x">
          <SectionHeader
            index="02"
            eyebrow="Twelve automation workflows"
            title={<span id="workflows-heading">See each workflow, step by step.</span>}
            lede="Select a workflow to watch it run. Each step sits in the lane of whoever acts — your team, CANARES Factoryx, or a supplier or customer — and is labelled with how it works."
            align="split"
          />
          <div className="mt-16">
            <AutomationFlow />
          </div>
        </div>
      </section>

      {/* Reference table */}
      <section className="border-t border-line bg-white py-24 sm:py-32" aria-labelledby="table-heading">
        <div className="container-x">
          <SectionHeader index="03" eyebrow="At a glance" title={<span id="table-heading">Every workflow, how it is triggered and where it runs.</span>} />
          <div className="relative mt-12 overflow-x-auto">
            <table className="w-full min-w-[52rem] border-collapse text-left">
              <caption className="sr-only">CANARES Factoryx automation workflows, their type, trigger and modules</caption>
              <thead>
                <tr className="border-b border-line-strong">
                  {['Workflow', 'How it works', 'Trigger', 'Business value', 'Modules'].map((h) => (
                    <th key={h} scope="col" className="label-mono py-4 pr-6 font-medium text-steel-500">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {automations.map((a) => (
                  <tr key={a.id} className="border-b border-line align-top transition-colors hover:bg-ivory/70">
                    <th scope="row" className="py-5 pr-6 text-[0.98rem] font-semibold text-ink-950">
                      {a.title}
                    </th>
                    <td className="py-5 pr-6">
                      <div className="flex flex-wrap gap-1.5">
                        {a.kinds.map((k) => (
                          <KindTag key={k} kind={k} />
                        ))}
                      </div>
                    </td>
                    <td className="py-5 pr-6 text-sm text-ink-700">{a.trigger}</td>
                    <td className="max-w-xs py-5 pr-6 text-sm leading-relaxed text-ink-700">{a.value}</td>
                    <td className="py-5 pr-2">
                      <div className="flex flex-col gap-1">
                        {a.modules.slice(0, 3).map((slug) => {
                          const m = moduleBySlug(slug);
                          return m ? (
                            <Link key={slug} to={`/modules/${slug}`} className="whitespace-nowrap font-mono text-[0.7rem] text-steel-500 hover:text-signal-700">
                              {m.number} {m.shortName}
                            </Link>
                          ) : null;
                        })}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* AI + principles */}
      <section className="border-t border-line bg-ivory py-24 sm:py-32" aria-labelledby="ai-heading">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <KindTag kind="ai" long />
            <h2 id="ai-heading" className="heading-xl mt-6 text-ink-950" data-reveal>
              Where AI fits.
            </h2>
            <p className="mt-6 text-[1.05rem] leading-relaxed text-ink-700" data-reveal>
              CANARES Factoryx includes AI-powered capabilities alongside its workflow engine. We keep them clearly separate from the automation described above, because
              they work differently: AI assists a person with a suggestion to review, while scheduled and rule-based automation executes exactly as configured.
            </p>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-ink-700" data-reveal>
              Either way, the human mind leads: an AI agent prepares, a person decides. Ask us to show the AI capabilities relevant to your operation during your demo.
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="label-mono mb-6 text-steel-500">Our automation principles</p>
            <ol className="space-y-8">
              {principles.map((p, i) => (
                <li key={p.title} className="flex gap-6 border-t border-line pt-7" data-reveal>
                  <span className="font-mono text-sm text-signal-700">{String(i + 1).padStart(2, '0')}</span>
                  <span>
                    <span className="block text-xl font-semibold tracking-tight text-ink-950">{p.title}</span>
                    <span className="mt-2 block leading-relaxed text-ink-700">{p.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <CtaBand title="See the workflows running on your own data." text="In a demo we can walk through the procurement, production, quality, dispatch and billing workflows using examples from your plant." />
    </>
  );
}
