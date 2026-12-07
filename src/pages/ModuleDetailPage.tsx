import { Link, useParams } from 'react-router';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { CtaBand } from '../components/layout/CtaBand';
import { ButtonLink } from '../components/ui/ButtonLink';
import { KindTag } from '../components/ui/KindTag';
import { PreviewNote } from '../components/ui/PreviewNote';
import { AppFrame } from '../components/previews/AppFrame';
import { ModuleScreenView } from '../components/previews/Screens';
import { moduleBySlug, moduleCategories, modules } from '../content/modules';
import { lifecycle } from '../content/lifecycle';
import { automations } from '../content/automations';
import { automationKinds } from '../content/automationKinds';
import NotFoundPage from './NotFoundPage';
import { cn } from '../lib/cn';

export default function ModuleDetailPage() {
  const { slug = '' } = useParams();
  const m = moduleBySlug(slug);
  if (!m) return <NotFoundPage />;

  const index = modules.findIndex((x) => x.slug === m.slug);
  const prev = modules[(index - 1 + modules.length) % modules.length];
  const next = modules[(index + 1) % modules.length];
  const category = moduleCategories.find((c) => c.id === m.category);
  const stages = lifecycle.filter((s) => s.modules.includes(m.slug));
  const flows = automations.filter((a) => a.modules.includes(m.slug)).slice(0, 4);
  const Icon = m.icon;

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Modules', to: '/modules' }, { label: m.name }]}
        eyebrow={`Module ${m.number} of 18 · ${category?.name ?? ''}`}
        title={m.name}
        lede={m.tagline}
        actions={
          <>
            <ButtonLink to="/contact">Book a demo</ButtonLink>
            <ButtonLink to="/modules" variant="secondary" arrow={false}>
              All modules
            </ButtonLink>
          </>
        }
        aside={
          <div>
            <AppFrame title={m.screen.title} active={m.slug}>
              <ModuleScreenView screen={m.screen} />
            </AppFrame>
            <PreviewNote className="mt-4" />
          </div>
        }
      />

      {/* Overview + features */}
      <section className="bg-white py-24 sm:py-28" aria-labelledby="features-heading">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <span className="flex size-14 items-center justify-center rounded-[10px] border border-line bg-ivory text-signal-700">
                <Icon className="size-6" aria-hidden="true" strokeWidth={1.6} />
              </span>
              <h2 id="features-heading" className="heading-lg mt-6 text-ink-950" data-reveal>
                What {m.name} does
              </h2>
              <p className="mt-5 text-[1.05rem] leading-relaxed text-ink-700" data-reveal>
                {m.description}
              </p>
            </div>
          </div>
          <div className="lg:col-span-8">
            <p className="label-mono mb-6 text-steel-500">Capabilities</p>
            <ol className="grid gap-px overflow-hidden rounded-[8px] border border-line bg-line sm:grid-cols-2">
              {m.features.map((f, i) => (
                <li key={f.name} className="bg-white p-6 sm:p-7 sm:last:odd:col-span-2" data-reveal>
                  <span className="font-mono text-xs text-signal-700">
                    {m.number}.{String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink-950">{f.name}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-700">{f.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Benefits + automation */}
      <section className="border-t border-line bg-ivory py-24 sm:py-28" aria-labelledby="benefits-heading">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow flex items-center gap-3 text-signal-700">
              <span aria-hidden="true" className="h-px w-8 bg-signal" />
              Operational benefits
            </p>
            <h2 id="benefits-heading" className="heading-xl mt-6 text-ink-950" data-reveal>
              What changes for your team.
            </h2>
            <ul className="mt-12 border-b border-line">
              {m.benefits.map((b, i) => (
                <li key={b} className="grid grid-cols-[3.25rem_1fr] items-baseline gap-4 border-t border-line py-6 sm:grid-cols-[4.5rem_1fr]" data-reveal>
                  <span className="text-[1.75rem] font-semibold leading-none tracking-[-0.03em] text-signal tabular sm:text-[2.25rem]" style={{ fontStretch: '88%' }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-lg leading-snug text-ink-900">{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            {m.automations.length > 0 ? (
              <div className="overflow-hidden rounded-[8px] border border-line bg-white shadow-card" data-reveal>
                <p className="label-mono border-b border-line bg-white px-6 py-4 text-steel-500">Automation in this module</p>
                <ul className="divide-y divide-line">
                  {m.automations.map((a) => (
                    <li key={a.label} className="relative px-6 py-5">
                      <span
                        aria-hidden="true"
                        className={cn('absolute inset-y-5 left-0 w-[3px] rounded-r-full', automationKinds[a.kind].side === 'human' ? 'bg-signal' : 'bg-blue')}
                      />
                      <KindTag kind={a.kind} long />
                      <p className="mt-3 font-semibold text-ink-950">{a.label}</p>
                      <p className="mt-1 text-sm leading-relaxed text-steel-600">{automationKinds[a.kind].description}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="rounded-[8px] border border-line bg-white p-6 shadow-card" data-reveal>
                <p className="label-mono text-steel-500">Part of the connected platform</p>
                <p className="mt-3 text-ink-700">
                  {m.name} shares records with the rest of CANARES Factoryx, so the information it holds is available wherever it is needed.
                </p>
              </div>
            )}
            {stages.length > 0 && (
              <div className="mt-10" data-reveal>
                <p className="label-mono mb-4 text-steel-500">Where it sits in the lifecycle</p>
                <ol className="flex flex-wrap gap-1.5">
                  {lifecycle.map((s) => {
                    const on = stages.some((x) => x.id === s.id);
                    return (
                      <li
                        key={s.id}
                        className={
                          on
                            ? 'rounded-[3px] bg-signal-600 px-2 py-1 font-mono text-[0.7rem] text-white'
                            : 'rounded-[3px] bg-white px-2 py-1 font-mono text-[0.7rem] text-steel-500 ring-1 ring-inset ring-line'
                        }
                      >
                        {s.code} <span className="sr-only">{s.name}{on ? ' (this module)' : ''}</span>
                      </li>
                    );
                  })}
                </ol>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Workflows involving this module */}
      {flows.length > 0 && (
        <section className="border-t border-line bg-white py-24 sm:py-28" aria-labelledby="flows-heading">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 id="flows-heading" className="heading-lg max-w-2xl text-ink-950" data-reveal>
                Workflows that involve {m.name}
              </h2>
              <Link to="/automation" className="link-arrow text-ink-950">
                All automation workflows <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <ul className="mt-12 grid gap-px overflow-hidden rounded-[8px] border border-line bg-line md:grid-cols-2">
              {flows.map((f) => (
                <li key={f.id} className="bg-white p-7 md:last:odd:col-span-2" data-reveal>
                  <div className="flex flex-wrap gap-1.5">
                    {f.kinds.map((k) => (
                      <KindTag key={k} kind={k} />
                    ))}
                  </div>
                  <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink-950">{f.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-700">{f.withCanares}</p>
                  <p className="mt-5 border-t border-line pt-4 font-mono text-[0.7rem] leading-relaxed text-steel-500">
                    {f.steps.map((s) => s.label).join(' → ')}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Related modules */}
      <section className="border-t border-line bg-ivory py-24 sm:py-28" aria-labelledby="related-heading">
        <div className="container-x">
          <h2 id="related-heading" className="heading-lg text-ink-950" data-reveal>
            Works closely with
          </h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {m.related.map((slug) => {
              const r = moduleBySlug(slug);
              if (!r) return null;
              const RIcon = r.icon;
              return (
                <li key={slug} data-reveal>
                  <Link to={`/modules/${slug}`} className="group flex h-full flex-col rounded-[8px] border border-line bg-white p-6 shadow-card transition-colors hover:border-ink-900">
                    <span className="flex items-center justify-between">
                      <RIcon className="size-5 text-signal-700" aria-hidden="true" strokeWidth={1.7} />
                      <ArrowUpRight className="size-4 text-steel-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink-950" aria-hidden="true" />
                    </span>
                    <span className="mt-6 font-mono text-xs text-steel-500">Module {r.number}</span>
                    <span className="mt-1 text-lg font-semibold text-ink-950">{r.name}</span>
                    <span className="mt-2 text-sm leading-relaxed text-ink-600">{r.tagline}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <nav aria-label="Module navigation" className="mt-16 grid gap-4 border-t border-line-strong pt-8 sm:grid-cols-2">
            <Link to={`/modules/${prev.slug}`} className="group flex items-center gap-4">
              <ArrowLeft className="size-5 text-steel-400 transition-transform group-hover:-translate-x-1 group-hover:text-ink-950" aria-hidden="true" />
              <span>
                <span className="label-mono block text-steel-500">Previous · {prev.number}</span>
                <span className="font-semibold text-ink-950">{prev.name}</span>
              </span>
            </Link>
            <Link to={`/modules/${next.slug}`} className="group flex items-center justify-end gap-4 text-right">
              <span>
                <span className="label-mono block text-steel-500">Next · {next.number}</span>
                <span className="font-semibold text-ink-950">{next.name}</span>
              </span>
              <ArrowRight className="size-5 text-steel-400 transition-transform group-hover:translate-x-1 group-hover:text-ink-950" aria-hidden="true" />
            </Link>
          </nav>
        </div>
      </section>

      <CtaBand title={`See ${m.name} in a live demo.`} />
    </>
  );
}
