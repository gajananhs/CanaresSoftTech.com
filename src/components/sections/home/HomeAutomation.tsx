import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { SectionHeader } from '../../ui/SectionHeader';
import { KindTag } from '../../ui/KindTag';
import { AutomationFlow } from '../../visuals/AutomationFlow';
import { automationKindOrder, automationKinds } from '../../../content/automationKinds';

/** Section 6 — automation intelligence (Experience C). */
export function HomeAutomation() {
  return (
    <section className="surface-ink relative overflow-hidden py-24 sm:py-32 lg:py-40" aria-labelledby="automation-heading">
      <div className="container-x">
        <SectionHeader
          tone="light"
          index="05"
          eyebrow="Automation intelligence"
          title={<span id="automation-heading">The routine work runs itself. People decide what matters.</span>}
          lede="CANARES ERP takes over the repetitive coordination between departments — checking, raising, routing, posting, notifying — and brings people in where judgement is needed."
          align="split"
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-[4px] bg-white/10 sm:grid-cols-2 lg:grid-cols-4" data-reveal>
          {automationKindOrder.map((k) => (
            <div key={k} className="bg-ink-950 p-5">
              <KindTag kind={k} tone="dark" long />
              <p className="mt-3 text-sm leading-relaxed text-steel-300">{automationKinds[k].description}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 max-w-3xl text-sm text-steel-400" data-reveal>
          Every automation on this site is labelled by how it works. The workflows below are scheduled and rule-based automation with human approvals — we do not describe
          them as AI.
        </p>

        <div className="mt-16">
          <AutomationFlow tone="dark" ids={['hourly-procurement', 'work-orders', 'ncr-rework', 'packing-slips', 'tally-sync', 'lead-assignment']} />
        </div>

        <div className="mt-14 border-t border-white/10 pt-8">
          <Link to="/automation" className="link-arrow text-white">
            See all twelve automation workflows <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
