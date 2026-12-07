import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { CtaBand } from '../components/layout/CtaBand';
import { KindTag } from '../components/ui/KindTag';
import { StageChips } from '../components/previews/Screens';
import { moduleBySlug, moduleCategories, modules, type ModuleCategoryId } from '../content/modules';
import { site } from '../config/site';
import { cn } from '../lib/cn';

type Filter = 'all' | ModuleCategoryId;

export default function ModulesPage() {
  const [filter, setFilter] = useState<Filter>('all');
  const shown = filter === 'all' ? modules : modules.filter((m) => m.category === filter);

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Modules' }]}
        eyebrow="Module directory"
        title={`${site.facts.modules} modules. ${site.facts.features} features. One connected factory.`}
        lede="Every CANARES Factoryx module, with its capabilities, the operational benefit it brings and the modules it works most closely with. Select a module for its full detail page."
      >
        <ol
          className="hero-fade mt-14 grid grid-cols-6 gap-px overflow-hidden rounded-[8px] border border-line bg-line shadow-card sm:grid-cols-9 lg:grid-cols-18"
          style={{ animationDelay: '0.4s' }}
        >
          {modules.map((m) => (
            <li key={m.slug} className="bg-white">
              <Link
                to={`/modules/${m.slug}`}
                className="group relative flex h-full flex-col justify-between gap-6 p-3 transition-colors duration-300 hover:bg-ivory sm:gap-7"
                title={m.name}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-signal transition-transform duration-500 ease-out-expo group-hover:scale-x-100"
                />
                <span className="font-mono text-[0.7rem] text-steel-500 transition-colors group-hover:text-signal-700">{m.number}</span>
                <m.icon className="size-4 text-ink-700 transition-colors group-hover:text-ink-950" aria-hidden="true" strokeWidth={1.7} />
                <span className="sr-only">{m.name}</span>
              </Link>
            </li>
          ))}
        </ol>
      </PageHero>

      <section className="bg-white pb-24 sm:pb-32" aria-label="All modules">
        {/* Filter bar */}
        <div className="sticky top-[4.5rem] z-30 border-b border-line bg-white shadow-[0_10px_24px_-22px_rgb(23_33_43/0.35)]">
          <div className="container-x">
            <div role="group" aria-label="Filter modules by category" className="no-scrollbar relative -mx-5 flex gap-1.5 overflow-x-auto py-3 pl-5 pr-12 [mask-image:linear-gradient(to_right,black_calc(100%-3rem),transparent)] sm:mx-0 sm:pl-0">
              {[{ id: 'all' as Filter, name: 'All modules' }, ...moduleCategories.map((c) => ({ id: c.id as Filter, name: c.name }))].map((c) => {
                const on = filter === c.id;
                const count = c.id === 'all' ? modules.length : modules.filter((m) => m.category === c.id).length;
                return (
                  <button
                    key={c.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setFilter(c.id)}
                    className={cn(
                      'inline-flex shrink-0 items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors',
                      on ? 'bg-ink-900 text-white' : 'bg-white text-ink-700 ring-1 ring-inset ring-line hover:text-ink-950 hover:ring-ink-900/40',
                    )}
                  >
                    {c.name}
                    <span aria-hidden="true" className={cn('font-mono text-[0.66rem] tabular', on ? 'text-steel-300' : 'text-steel-500')}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="container-x">
          <p className="sr-only" aria-live="polite">
            Showing {shown.length} modules
          </p>
          <ul>
            {shown.map((m) => {
              const Icon = m.icon;
              const cat = moduleCategories.find((c) => c.id === m.category);
              return (
                <li key={m.slug} id={m.slug} className="grid gap-8 border-b border-line py-14 lg:grid-cols-12 lg:gap-10" data-reveal>
                  <div className="lg:col-span-4">
                    <div className="flex items-center gap-4">
                      <span className="flex size-12 items-center justify-center rounded-[8px] border border-line bg-ivory text-signal-700">
                        <Icon className="size-5" aria-hidden="true" strokeWidth={1.6} />
                      </span>
                      <span>
                        <span className="block font-mono text-xs text-signal-700">Module {m.number}</span>
                        <span className="label-mono mt-0.5 block text-steel-500">{cat?.name}</span>
                      </span>
                    </div>
                    <h2 className="heading-lg mt-6 text-ink-950">
                      <Link to={`/modules/${m.slug}`} className="hover:underline hover:decoration-signal hover:decoration-2 hover:underline-offset-[6px]">
                        {m.name}
                      </Link>
                    </h2>
                    <p className="mt-3 text-[1.02rem] font-medium leading-snug text-ink-800">{m.tagline}</p>
                    <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-600">{m.description}</p>
                    <div className="mt-6 rounded-[6px] border border-line bg-ivory p-3" aria-hidden="true">
                      <p className="mb-2 text-[0.7rem] font-semibold text-ink-900">{m.screen.title}</p>
                      <StageChips chips={m.screen.chips} active={0} />
                    </div>
                  </div>

                  <div className="lg:col-span-4">
                    <p className="label-mono mb-4 text-steel-500">Features</p>
                    <ul className="space-y-3.5">
                      {m.features.map((f) => (
                        <li key={f.name}>
                          <p className="font-semibold text-ink-950">{f.name}</p>
                          <p className="mt-0.5 text-[0.9rem] leading-relaxed text-ink-600">{f.detail}</p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-4">
                    <p className="label-mono mb-4 text-steel-500">Operational benefits</p>
                    <ul className="space-y-2.5">
                      {m.benefits.map((b) => (
                        <li key={b} className="flex gap-2.5 text-[0.95rem] text-ink-800">
                          <span className="mt-[0.62rem] h-px w-3 shrink-0 bg-signal" aria-hidden="true" />
                          {b}
                        </li>
                      ))}
                    </ul>
                    {m.automations.length > 0 && (
                      <>
                        <p className="label-mono mb-3 mt-8 text-steel-500">Automation</p>
                        <ul className="space-y-2">
                          {m.automations.map((a) => (
                            <li key={a.label} className="flex items-start gap-2.5 text-[0.88rem] leading-snug text-ink-700">
                              <KindTag kind={a.kind} className="mt-px shrink-0" /> <span className="pt-[0.2rem]">{a.label}</span>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                    <p className="label-mono mb-3 mt-8 text-steel-500">Related modules</p>
                    <ul className="flex flex-wrap gap-1.5">
                      {m.related.map((slug) => {
                        const r = moduleBySlug(slug);
                        return r ? (
                          <li key={slug}>
                            <Link to={`/modules/${slug}`} className="inline-flex items-center gap-1 rounded-[3px] border border-line bg-white px-2 py-1 text-[0.82rem] text-ink-800 transition-colors hover:border-ink-900 hover:bg-ivory hover:text-ink-950">
                              <span className="font-mono text-[0.65rem] text-steel-500">{r.number}</span> {r.name}
                              <ArrowUpRight className="size-3" aria-hidden="true" />
                            </Link>
                          </li>
                        ) : null;
                      })}
                    </ul>
                    <Link to={`/modules/${m.slug}`} className="link-arrow mt-8 text-ink-950">
                      Module details <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mt-10 max-w-3xl text-sm text-ink-600">
            The capabilities listed are the named features of each module. The complete CANARES Factoryx platform includes {site.facts.features} features across{' '}
            {site.facts.modules} modules; your demo can cover any of them in detail.
          </p>
        </div>
      </section>

      <CtaBand title="Find the modules your plant needs first." />
    </>
  );
}
