import { Link } from 'react-router';
import { ArrowUpRight, Info } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { CtaBand } from '../components/layout/CtaBand';
import { ButtonLink } from '../components/ui/ButtonLink';
import { SectionHeader } from '../components/ui/SectionHeader';
import { industries } from '../content/industries';
import { moduleBySlug } from '../content/modules';

const common = [
  { label: 'Integrated BOM, MRP and work orders', module: 'planning-mrp' },
  { label: 'Hourly automatic procurement', module: 'purchase' },
  { label: 'Quality gates with automatic NCRs', module: 'quality' },
  { label: 'Stock ledger, reservations and alerts', module: 'inventory' },
  { label: 'GST e-invoicing and two-way Tally sync', module: 'billing-gst-tally' },
  { label: 'CEO dashboard and on-time delivery board', module: 'dashboards' },
];

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Industries' }]}
        eyebrow="Industries"
        title="Built for manufacturers who make, assemble and ship engineered products."
        lede="CANARES ERP is a general manufacturing platform. These are the kinds of businesses whose day-to-day problems its standard capabilities address most directly."
        actions={<ButtonLink to="/contact">Discuss your operation</ButtonLink>}
      />

      <section className="bg-paper py-20 sm:py-28" aria-labelledby="industries-heading">
        <div className="container-x">
          <div className="mb-14 flex max-w-3xl gap-3 rounded-[3px] border border-ink-900/12 bg-white p-5 text-[0.95rem] leading-relaxed text-ink-700" data-reveal>
            <Info className="mt-0.5 size-5 shrink-0 text-signal-700" aria-hidden="true" />
            <p>
              The fit described for each segment is based on capabilities that are standard across CANARES ERP. The platform does not include industry-specific modules;
              your demo will show how the standard modules map to your processes.
            </p>
          </div>
          <h2 id="industries-heading" className="sr-only">
            Industry segments
          </h2>
          <ol className="border-t border-ink-900/15">
            {industries.map((ind, i) => (
              <li key={ind.id} id={ind.id} className="grid gap-6 border-b border-ink-900/12 py-12 lg:grid-cols-12 lg:gap-10" data-reveal>
                <div className="lg:col-span-4">
                  <span className="font-mono text-sm text-signal-700">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="heading-lg mt-3 text-ink-950">{ind.name}</h3>
                </div>
                <div className="lg:col-span-4">
                  <p className="label-mono mb-2 text-steel-500">The challenge</p>
                  <p className="text-[1.02rem] leading-relaxed text-ink-700">{ind.challenge}</p>
                  <p className="label-mono mb-2 mt-6 text-steel-500">How CANARES ERP fits</p>
                  <p className="text-[1.02rem] leading-relaxed text-ink-900">{ind.fit}</p>
                </div>
                <div className="lg:col-span-4">
                  <p className="label-mono mb-3 text-steel-500">Relevant capabilities</p>
                  <ul className="divide-y divide-ink-900/10 border-y border-ink-900/10">
                    {ind.capabilities.map((c) => {
                      const m = moduleBySlug(c.module);
                      return (
                        <li key={c.label}>
                          <Link to={`/modules/${c.module}`} className="group flex items-center justify-between gap-3 py-3">
                            <span>
                              <span className="block font-medium text-ink-950">{c.label}</span>
                              {m && <span className="font-mono text-[0.68rem] text-steel-500">Module {m.number} · {m.name}</span>}
                            </span>
                            <ArrowUpRight className="size-4 shrink-0 text-steel-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink-950" aria-hidden="true" />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="surface-dark py-24 sm:py-28" aria-labelledby="common-heading">
        <div className="container-x">
          <SectionHeader
            tone="light"
            eyebrow="Common to every manufacturer"
            title={<span id="common-heading">Whatever you make, the coordination problems are the same.</span>}
            lede="Every segment above relies on the same core: planning connected to purchase, quality built into production, and billing that keeps Tally in step."
            align="split"
          />
          <ul className="mt-14 grid gap-px overflow-hidden rounded-[3px] bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {common.map((c) => {
              const m = moduleBySlug(c.module);
              return (
                <li key={c.label} className="bg-ink-900" data-reveal>
                  <Link to={`/modules/${c.module}`} className="group flex h-full flex-col justify-between gap-8 p-7 transition-colors hover:bg-ink-800">
                    <span className="text-lg font-semibold text-white">{c.label}</span>
                    <span className="flex items-center justify-between font-mono text-xs text-steel-400">
                      {m ? `${m.number} ${m.name}` : ''}
                      <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <CtaBand title="Tell us what you make. We’ll show you how it runs." />
    </>
  );
}
