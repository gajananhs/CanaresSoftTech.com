import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { SectionHeader } from '../../ui/SectionHeader';
import { AppFrame } from '../../previews/AppFrame';
import { ModuleScreenView } from '../../previews/Screens';
import { KindTag } from '../../ui/KindTag';
import { PreviewNote } from '../../ui/PreviewNote';
import { moduleCategories, modulesInCategory, modules, type ErpModule } from '../../../content/modules';
import { cn } from '../../../lib/cn';

function ModuleDetail({ m }: { m: ErpModule }) {
  const Icon = m.icon;
  return (
    <div>
      <div className="flex items-start justify-between gap-6">
        <div>
          <p className="font-mono text-sm text-signal-700">Module {m.number}</p>
          <h3 className="heading-lg mt-2 text-ink-950">{m.name}</h3>
          <p className="mt-3 max-w-lg text-[1.05rem] leading-relaxed text-ink-700">{m.tagline}</p>
        </div>
        <span className="hidden size-14 shrink-0 items-center justify-center rounded-[10px] border border-signal/25 bg-signal-soft text-signal-700 sm:flex">
          <Icon className="size-6" aria-hidden="true" strokeWidth={1.6} />
        </span>
      </div>
      <ul className="mt-6 grid gap-x-6 gap-y-2 sm:grid-cols-2">
        {m.features.map((f) => (
          <li key={f.name} className="flex gap-2.5 border-b border-line pb-2 text-[0.95rem] text-ink-800">
            <span className="mt-[0.6rem] h-px w-3 shrink-0 bg-steel-400" aria-hidden="true" />
            {f.name}
          </li>
        ))}
      </ul>
      {m.automations.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2">
          {m.automations.map((a) => (
            <span key={a.label} className="inline-flex items-center gap-2 text-[0.8rem] text-ink-700">
              <KindTag kind={a.kind} /> {a.label}
            </span>
          ))}
        </div>
      )}
      <div className="mt-8">
        <AppFrame title={m.screen.title} active={m.slug} compact>
          <ModuleScreenView screen={m.screen} />
        </AppFrame>
        <PreviewNote className="mt-3" />
      </div>
      <Link to={`/modules/${m.slug}`} className="link-arrow mt-6 text-ink-950">
        Explore {m.name} <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </div>
  );
}

/** Section 5 — all 18 modules as an editorial, grouped index with a live detail panel. */
export function HomeModules() {
  const [selected, setSelected] = useState(modules[0].slug);
  const current = modules.find((m) => m.slug === selected) ?? modules[0];

  return (
    <section className="bg-white py-24 sm:py-32 lg:py-40" aria-labelledby="modules-heading">
      <div className="container-x">
        <SectionHeader
          index="04"
          eyebrow="18 integrated modules"
          title={<span id="modules-heading">Everything a manufacturer runs on, in one platform.</span>}
          lede="Eighteen modules and 109 features, grouped the way a factory actually works. Select any module to see its capabilities and what its screen looks like."
          align="split"
        />

        <div className="mt-16 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            {moduleCategories.map((cat) => (
              <div key={cat.id} className="border-t border-line py-5 first:border-t-0 first:pt-0" data-reveal>
                <p className="label-mono mb-2 text-steel-500">{cat.name}</p>
                <ul>
                  {modulesInCategory(cat.id).map((m) => {
                    const on = m.slug === selected;
                    return (
                      <li key={m.slug}>
                        <button
                          type="button"
                          aria-expanded={on}
                          onClick={() => setSelected(m.slug)}
                          onMouseEnter={() => window.matchMedia('(hover: hover) and (min-width: 1024px)').matches && setSelected(m.slug)}
                          className="group relative flex w-full items-baseline gap-4 py-2 text-left"
                        >
                          <span
                            aria-hidden="true"
                            className={cn(
                              'absolute -left-3 top-1/2 h-6 w-[2px] -translate-y-1/2 rounded-full bg-signal transition-opacity sm:-left-4',
                              on ? 'opacity-100' : 'opacity-0',
                            )}
                          />
                          <span className={cn('font-mono text-xs transition-colors', on ? 'text-signal-700' : 'text-steel-500')}>{m.number}</span>
                          <span
                            className={cn(
                              'text-[clamp(1.25rem,2vw,1.7rem)] font-semibold leading-tight tracking-[-0.02em] transition-colors',
                              on ? 'text-ink-950' : 'text-steel-500 group-hover:text-ink-800',
                            )}
                          >
                            {m.name}
                          </span>
                          <ChevronDown aria-hidden="true" className={cn('ml-auto size-4 shrink-0 self-center text-steel-500 transition-transform lg:hidden', on && 'rotate-180')} />
                          <ArrowRight aria-hidden="true" className={cn('ml-auto hidden size-4 shrink-0 self-center transition-all lg:block', on ? 'text-signal-700 opacity-100' : 'opacity-0')} />
                        </button>
                        {/* Inline detail on small screens */}
                        {on && (
                          <div className="mb-6 mt-3 rounded-[10px] border border-line bg-ivory p-5 sm:p-6 lg:hidden">
                            <ModuleDetail m={m} />
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          <div className="hidden lg:col-span-7 lg:block">
            <div className="sticky top-28 rounded-[10px] border border-line bg-ivory p-8 xl:p-10" aria-live="polite">
              <div key={current.slug} className="page-enter">
                <ModuleDetail m={current} />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-8">
          <p className="max-w-xl text-steel-600">The full directory covers every module’s features, operational benefits and related modules.</p>
          <Link to="/modules" className="btn btn-secondary">
            Browse the module directory <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
