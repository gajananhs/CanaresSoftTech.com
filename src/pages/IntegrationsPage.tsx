import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { CtaBand } from '../components/layout/CtaBand';
import { ButtonLink } from '../components/ui/ButtonLink';
import { SectionHeader } from '../components/ui/SectionHeader';
import { IntegrationHub } from '../components/visuals/IntegrationHub';
import { integrations } from '../content/integrations';
import { moduleBySlug } from '../content/modules';
import { cn } from '../lib/cn';

const journey = [
  { system: 'IndiaMART', step: 'An enquiry arrives and becomes a lead, assigned automatically.' },
  { system: 'CANARES Factoryx', step: 'The quotation is won and becomes a sales order; material is planned and bought.' },
  { system: 'WhatsApp', step: 'Suppliers confirm purchase orders from a WhatsApp message or link.' },
  { system: 'CANARES Factoryx', step: 'Production, quality and dispatch complete the order; the customer receives a dispatch email.' },
  { system: 'GST e-invoicing', step: 'The tax invoice is generated with IRN and QR code.' },
  { system: 'Tally', step: 'The invoice is posted to Tally automatically, and payments are tracked.' },
];

export default function IntegrationsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Integrations' }]}
        eyebrow="Integrations"
        title="Keep the tools your business relies on. Stop re-keying between them."
        lede="CANARES Factoryx connects with Tally, IndiaMART, WhatsApp and GST e-invoicing, and notifies people by email — so information entered once travels where it is needed."
        actions={<ButtonLink to="/contact">Book a demo</ButtonLink>}
      />

      <section className="bg-ivory py-24 sm:py-32" aria-labelledby="hub-heading">
        <div className="container-x">
          <SectionHeader index="01" eyebrow="The connected business" title={<span id="hub-heading">How CANARES Factoryx connects.</span>} align="split" lede="Direction matters: some connections bring information in, some send it out, and Tally stays in step both ways." />
          <div className="mt-16">
            <IntegrationHub />
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white py-24 sm:py-32" aria-labelledby="detail-heading">
        <div className="container-x">
          <SectionHeader index="02" eyebrow="Integration details" title={<span id="detail-heading">What each connection does.</span>} />
          <ul className="mt-14 grid gap-px overflow-hidden rounded-[8px] border border-line bg-line md:grid-cols-2">
            {integrations.map((i) => (
              <li key={i.id} id={i.id} className="flex flex-col bg-white p-7 sm:p-9 md:last:odd:col-span-2" data-reveal>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="label-mono text-steel-500">{i.category}</p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950">{i.name}</h3>
                  </div>
                  <span className="shrink-0 rounded-[3px] bg-info-soft px-2 py-1 font-mono text-[0.66rem] text-blue-700">{i.directionLabel}</span>
                </div>
                <p className="mt-4 text-[1rem] leading-relaxed text-ink-700">{i.summary}</p>
                <ul className="mt-5 flex-1 space-y-1.5">
                  {i.details.map((d) => (
                    <li key={d} className="flex gap-2.5 text-[0.92rem] text-ink-800">
                      <span className="mt-[0.6rem] h-px w-3 shrink-0 bg-signal" aria-hidden="true" />
                      {d}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-x-4 gap-y-1 border-t border-line pt-4">
                  {i.modules.map((slug) => {
                    const m = moduleBySlug(slug);
                    return m ? (
                      <Link key={slug} to={`/modules/${slug}`} className="inline-flex items-center gap-1 font-mono text-[0.7rem] text-steel-500 hover:text-signal-700">
                        {m.number} {m.name} <ArrowUpRight className="size-3" aria-hidden="true" />
                      </Link>
                    ) : null;
                  })}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line bg-ivory py-24 sm:py-32" aria-labelledby="journey-heading">
        <div className="container-x">
          <SectionHeader index="03" eyebrow="End to end" title={<span id="journey-heading">From an IndiaMART enquiry to an entry in Tally.</span>} align="split" lede="One order’s journey through the connected business — with no step re-typed from one system into another." />
          <ol className="relative mt-16 grid gap-y-10 border-l border-line-strong pl-8 md:grid-cols-3 md:gap-x-8 md:gap-y-12 md:border-l-0 md:pl-0 lg:grid-cols-6 lg:gap-x-6">
            {journey.map((j, i) => {
              const own = j.system === 'CANARES Factoryx';
              return (
                <li key={i} className="relative flex flex-col md:border-t md:border-line-strong md:pt-8" data-reveal>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute -left-[calc(2rem+5.5px)] top-1 size-[11px] rounded-full ring-4 ring-ivory md:-top-[6px] md:left-0',
                      own ? 'bg-signal' : 'border-2 border-blue bg-white',
                    )}
                  />
                  <span className="font-mono text-xs text-steel-500">{String(i + 1).padStart(2, '0')}</span>
                  <span className={cn('mt-3 font-semibold md:mt-5', own ? 'text-signal-700' : 'text-blue')}>{j.system}</span>
                  <span className="mt-2 text-[0.92rem] leading-relaxed text-ink-700">{j.step}</span>
                </li>
              );
            })}
          </ol>
          <p className="mt-14 max-w-3xl border-t border-line pt-6 text-sm text-steel-600">
            Only integrations confirmed in the CANARES Factoryx capability set are listed on this page. If your business depends on another system, raise it during your demo
            and we will discuss the options.
          </p>
        </div>
      </section>

      <CtaBand title="Show us your current systems. We’ll show you the connections." />
    </>
  );
}
