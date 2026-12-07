import { Link } from 'react-router';
import { CalendarClock, GitBranch, Sparkles, UserCheck } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { CtaBand } from '../components/layout/CtaBand';
import { ButtonLink } from '../components/ui/ButtonLink';
import { SectionHeader } from '../components/ui/SectionHeader';
import { KindTag } from '../components/ui/KindTag';
import { AutomationFlow } from '../components/visuals/AutomationFlow';
import { automations } from '../content/automations';
import { automationKindOrder, automationKinds } from '../content/automationKinds';
import { moduleBySlug } from '../content/modules';

const kindIcons = { scheduled: CalendarClock, rule: GitBranch, approval: UserCheck, ai: Sparkles } as const;

const kindExamples: Record<string, string[]> = {
  scheduled: ['Hourly automatic procurement', 'Daily automatic packing slips', 'Daily business and production alerts'],
  rule: ['Automatic NCR on a failed inspection', 'Automatic lead assignment', 'Invoice posting to Tally', 'Minimum-stock alerts and indents'],
  approval: ['Multi-level purchase approvals', 'Electronic engineering approvals', 'Production approval', 'Leave and salary advance approvals'],
  ai: ['Labelled separately wherever it appears', 'Assists people; never acts unattended'],
};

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

export default function AutomationPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'AI & Automation' }]}
        eyebrow="AI & Automation"
        title="Your factory’s routine coordination, handled by the system."
        lede="CANARES ERP automates the repetitive work between departments — checking stock, raising indents, generating work orders, preparing packing slips, posting invoices, assigning leads — and routes every decision that needs judgement to the right person."
        actions={
          <>
            <ButtonLink to="/contact">Book a demo</ButtonLink>
            <ButtonLink to="#workflows" variant="outline-light" arrow={false}>
              Explore the workflows
            </ButtonLink>
          </>
        }
      />

      {/* Taxonomy */}
      <section className="bg-paper py-24 sm:py-32" aria-labelledby="kinds-heading">
        <div className="container-x">
          <SectionHeader
            index="01"
            eyebrow="How it works"
            title={<span id="kinds-heading">Four kinds of automation, always labelled.</span>}
            lede="Not every automated step is the same. To make it clear what the system does on its own and where people decide, every workflow step on this site carries one of these labels."
            align="split"
          />
          <div className="mt-16 grid gap-px overflow-hidden rounded-[4px] bg-ink-900/10 md:grid-cols-2 xl:grid-cols-4">
            {automationKindOrder.map((k) => {
              const Icon = kindIcons[k];
              const info = automationKinds[k];
              return (
                <div key={k} className="flex flex-col bg-paper p-7 sm:p-8" data-reveal>
                  <Icon className="size-7 text-signal-700" aria-hidden="true" strokeWidth={1.5} />
                  <h3 className="mt-8 text-xl font-semibold tracking-tight text-ink-950">{info.label}</h3>
                  <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-ink-700">{info.description}</p>
                  <ul className="mt-6 space-y-1.5 border-t border-ink-900/10 pt-5">
                    {kindExamples[k].map((ex) => (
                      <li key={ex} className="text-sm text-ink-800">
                        {ex}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Workflows */}
      <section id="workflows" className="surface-ink scroll-mt-20 py-24 sm:py-32" aria-labelledby="workflows-heading">
        <div className="container-x">
          <SectionHeader
            tone="light"
            index="02"
            eyebrow="Twelve automation workflows"
            title={<span id="workflows-heading">See each workflow, step by step.</span>}
            lede="Select a workflow to watch it run. Each step shows who acts — CANARES ERP, your team, or a supplier or customer — and how the step works."
            align="split"
          />
          <div className="mt-16">
            <AutomationFlow tone="dark" />
          </div>
        </div>
      </section>

      {/* Reference table */}
      <section className="bg-white py-24 sm:py-32" aria-labelledby="table-heading">
        <div className="container-x">
          <SectionHeader index="03" eyebrow="At a glance" title={<span id="table-heading">Every workflow, how it is triggered and where it runs.</span>} />
          <div className="mt-12 relative overflow-x-auto">
            <table className="w-full min-w-[52rem] border-collapse text-left">
              <caption className="sr-only">CANARES ERP automation workflows, their type, trigger and modules</caption>
              <thead>
                <tr className="border-b border-ink-900/20">
                  {['Workflow', 'How it works', 'Trigger', 'Business value', 'Modules'].map((h) => (
                    <th key={h} scope="col" className="label-mono py-4 pr-6 font-medium text-steel-500">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {automations.map((a) => (
                  <tr key={a.id} className="border-b border-ink-900/10 align-top">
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
      <section className="surface-dark py-24 sm:py-32" aria-labelledby="ai-heading">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <KindTag kind="ai" tone="dark" long />
            <h2 id="ai-heading" className="heading-xl mt-6 text-white" data-reveal>
              Where AI fits.
            </h2>
            <p className="mt-6 text-[1.05rem] leading-relaxed text-steel-200" data-reveal>
              CANARES ERP includes AI-powered capabilities alongside its workflow engine. We keep them clearly separate from the automation described above, because
              they work differently: AI assists a person with a suggestion to review, while scheduled and rule-based automation executes exactly as configured.
            </p>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-steel-200" data-reveal>
              Ask us to show the AI capabilities relevant to your operation during your demo.
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="label-mono mb-6 text-steel-400">Our automation principles</p>
            <ol className="space-y-8">
              {principles.map((p, i) => (
                <li key={p.title} className="flex gap-6 border-t border-white/10 pt-7" data-reveal>
                  <span className="font-mono text-sm text-signal">{String(i + 1).padStart(2, '0')}</span>
                  <span>
                    <span className="block text-xl font-semibold tracking-tight text-white">{p.title}</span>
                    <span className="mt-2 block leading-relaxed text-steel-300">{p.text}</span>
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
