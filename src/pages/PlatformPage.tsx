import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { CtaBand } from '../components/layout/CtaBand';
import { ButtonLink } from '../components/ui/ButtonLink';
import { SectionHeader } from '../components/ui/SectionHeader';
import { OperationsFlow } from '../components/visuals/OperationsFlow';
import { FactoryOS } from '../components/visuals/FactoryOS';
import { architecture, businessFlows, roleViews } from '../content/platform';
import { moduleBySlug } from '../content/modules';
import { site } from '../config/site';
import { cn } from '../lib/cn';

function ArchitectureStack() {
  const [active, setActive] = useState('workflow');
  const layer = architecture.find((l) => l.id === active) ?? architecture[2];
  const layerIndex = architecture.findIndex((l) => l.id === layer.id);
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      <div className="lg:col-span-7">
        <div className="relative space-y-2.5" role="group" aria-label="Platform layers">
          {architecture.map((l, i) => {
            const on = l.id === active;
            return (
              <div key={l.id} style={{ marginLeft: `${i * 1.25}%`, marginRight: `${(architecture.length - 1 - i) * 1.25}%` }}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setActive(l.id)}
                onMouseEnter={() => setActive(l.id)}
                className={cn(
                  'group relative flex w-full items-center gap-4 overflow-hidden rounded-[6px] border px-4 py-4 text-left transition-all duration-300 sm:gap-5 sm:px-6 sm:py-5',
                  on
                    ? 'border-ink-900 bg-white text-ink-950 shadow-pop'
                    : 'border-line bg-ivory text-ink-900 hover:border-line-strong hover:bg-white',
                )}
              >
                <span aria-hidden="true" className={cn('absolute inset-y-0 left-0 w-[3px] transition-colors duration-300', on ? 'bg-signal' : 'bg-transparent')} />
                <span
                  className={cn(
                    'flex size-8 shrink-0 items-center justify-center rounded-[4px] font-mono text-[0.7rem] transition-colors duration-300',
                    on ? 'bg-signal-600 text-white' : 'bg-white text-steel-600 ring-1 ring-inset ring-line',
                  )}
                >
                  L{i + 1}
                </span>
                <span className="text-lg font-semibold tracking-tight sm:text-xl">{l.name}</span>
                <span className={cn('ml-auto hidden flex-wrap justify-end gap-1.5 md:flex')}>
                  {l.items.slice(0, 3).map((it) => (
                    <span
                      key={it}
                      className={cn(
                        'rounded-[3px] px-2 py-0.5 font-mono text-[0.62rem] transition-colors duration-300',
                        on ? 'bg-mist text-ink-700' : 'bg-white text-steel-600 ring-1 ring-inset ring-line',
                      )}
                    >
                      {it}
                    </span>
                  ))}
                </span>
              </button>
              </div>
            );
          })}
        </div>
      </div>
      <div className="lg:col-span-5" aria-live="polite">
        <div key={layer.id} className="page-enter overflow-hidden rounded-[8px] border border-line bg-white shadow-card lg:sticky lg:top-28">
          <div className="flex items-center justify-between gap-6 border-b border-line bg-ivory px-6 py-4 sm:px-8">
            <p className="label-mono text-signal-700">Layer · {layer.name}</p>
            <span aria-hidden="true" className="flex w-16 flex-col gap-[3px]">
              {architecture.map((l, i) => (
                <span
                  key={l.id}
                  className={cn('h-[3px] rounded-full', i === layerIndex ? 'bg-signal' : 'bg-line-strong')}
                  style={{ marginLeft: `${i * 6}%`, marginRight: `${(architecture.length - 1 - i) * 6}%` }}
                />
              ))}
            </span>
          </div>
          <div className="px-6 pb-7 pt-6 sm:px-8 sm:pb-8">
            <h3 className="text-balance text-[clamp(1.45rem,2.1vw,1.9rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-ink-950">{layer.summary}</h3>
            <ul className="mt-7 grid grid-cols-1 border-t border-line xs:grid-cols-2 xs:gap-x-6">
              {layer.items.map((it) => (
                <li key={it} className="flex gap-2.5 border-b border-line py-3 text-[0.95rem] text-ink-800">
                  <span className="mt-[0.7rem] h-px w-3 shrink-0 bg-signal" aria-hidden="true" />
                  {it}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PlatformPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Platform' }]}
        eyebrow="Platform overview"
        title="One manufacturing operating system, not eighteen separate tools."
        lede={`CANARES Factoryx is built as a single platform: shared records at the base, a workflow layer that moves work between departments, and ${site.facts.modules} modules on top — all reached through one login on any screen.`}
        actions={
          <>
            <ButtonLink to="/contact">Book a demo</ButtonLink>
            <ButtonLink to="/modules" variant="secondary">
              See all modules
            </ButtonLink>
          </>
        }
      />

      {/* Architecture */}
      <section className="bg-white py-24 sm:py-32" aria-labelledby="arch-heading">
        <div className="container-x">
          <SectionHeader
            index="01"
            eyebrow="Architecture"
            title={<span id="arch-heading">Five layers, one platform.</span>}
            lede="Each layer has a job. Together they mean a record entered once is available to every department, every workflow and every connected system that needs it."
            align="split"
          />
          <div className="mt-16">
            <ArchitectureStack />
          </div>
        </div>
      </section>

      {/* Operations visualisation */}
      <section className="relative overflow-hidden border-t border-line bg-ivory py-24 sm:py-32" aria-labelledby="ops-heading">
        <div
          aria-hidden="true"
          className="grid-blueprint pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_55%)]"
        />
        <div className="container-x relative">
          <SectionHeader
            index="02"
            eyebrow="Material and information"
            title={<span id="ops-heading">As material moves across the floor, information moves with it.</span>}
            lede="Every area of the plant posts its record as work happens — so stock, status and cost are known without anyone compiling them."
            align="split"
          />
          <div className="mt-14">
            <OperationsFlow />
          </div>
        </div>
      </section>

      {/* Business flows */}
      <section className="border-t border-line bg-white py-24 sm:py-32" aria-labelledby="flows-heading">
        <div className="container-x">
          <SectionHeader
            index="03"
            eyebrow="End-to-end flows"
            title={<span id="flows-heading">How information flows across departments.</span>}
            lede="The same platform carries each of the factory’s core processes from start to finish. Each step below is handled in the module shown beneath it."
          />
          <div className="mt-16 border-b border-line">
            {businessFlows.map((flow, fi) => (
              <div key={flow.id} className="border-t border-line py-9 sm:py-10" data-reveal>
                <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                  <h3 className="heading-md flex items-baseline gap-4 text-ink-950">
                    <span aria-hidden="true" className="font-mono text-xs font-normal tracking-normal text-signal-700">
                      {String(fi + 1).padStart(2, '0')}
                    </span>
                    {flow.name}
                  </h3>
                  <p className="text-steel-600">{flow.summary}</p>
                </div>
                <ol className="no-scrollbar relative -mx-5 flex overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0">
                  {flow.steps.map((s, i) => {
                    const m = moduleBySlug(s.module);
                    const last = i === flow.steps.length - 1;
                    return (
                      <li key={s.label} className="relative min-w-[9.5rem] flex-1 pr-4">
                        <div className="flex items-center">
                          <span
                            className={cn(
                              'flex size-8 shrink-0 items-center justify-center rounded-full font-mono text-[0.68rem]',
                              last ? 'bg-ink-900 text-white' : 'bg-white text-ink-900 ring-1 ring-inset ring-line-strong',
                            )}
                          >
                            {i + 1}
                          </span>
                          {!last && (
                            <span aria-hidden="true" className="ml-2 flex flex-1 items-center">
                              <span className="h-px flex-1 bg-line-strong" />
                              <span className="size-1.5 rotate-45 border-r border-t border-steel-400" />
                            </span>
                          )}
                        </div>
                        <p className="mt-4 font-semibold leading-snug text-ink-950">{s.label}</p>
                        {m && (
                          <Link to={`/modules/${m.slug}`} className="mt-1.5 inline-block font-mono text-[0.68rem] text-steel-500 underline-offset-4 hover:text-signal-700 hover:underline">
                            {m.number} {m.shortName}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Factory OS */}
      <section className="relative overflow-hidden border-t border-line bg-ivory py-24 sm:py-32" aria-labelledby="fos-heading">
        <div className="container-x">
          <SectionHeader
            index="04"
            eyebrow="Department by department"
            title={<span id="fos-heading">Explore every department and its handovers.</span>}
            align="split"
            lede="Select a department to see its modules, what it receives, what it hands off and the business benefit."
          />
          <div className="mt-16">
            <FactoryOS autoplay={false} />
          </div>
        </div>
      </section>

      {/* Roles */}
      <section className="border-t border-line bg-white py-24 sm:py-32" aria-labelledby="roles-heading">
        <div className="container-x">
          <SectionHeader
            index="05"
            eyebrow="Built for every role"
            title={<span id="roles-heading">Each person sees the part of the factory they run.</span>}
            lede={`With ${site.facts.roles} roles and per-user permissions, the same platform gives every person a view shaped to their job.`}
            align="split"
          />
          <ul className="mt-16 grid gap-px overflow-hidden rounded-[8px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
            {roleViews.map((r) => (
              <li key={r.role} className="flex flex-col bg-white p-6" data-reveal>
                <span aria-hidden="true" className="mb-5 block h-[2px] w-6 bg-signal" />
                <p className="font-semibold text-ink-950">{r.role}</p>
                <p className="mt-2 flex-1 text-[0.92rem] leading-relaxed text-ink-700">{r.gets}</p>
                <p className="mt-5 flex flex-wrap gap-1.5 border-t border-line pt-4">
                  {r.modules.map((slug) => {
                    const m = moduleBySlug(slug);
                    return m ? (
                      <Link
                        key={slug}
                        to={`/modules/${slug}`}
                        className="rounded-[3px] bg-ivory px-1.5 py-0.5 font-mono text-[0.68rem] text-ink-700 ring-1 ring-inset ring-line transition-colors hover:text-signal-700 hover:ring-signal/50"
                      >
                        {m.number} {m.shortName}
                      </Link>
                    ) : null;
                  })}
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-12">
            <Link to="/security" className="link-arrow text-ink-950">
              How roles and permissions work <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand title="See how CANARES Factoryx would connect your plant." />
    </>
  );
}
