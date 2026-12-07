import { Link } from 'react-router';
import { ArrowDown } from 'lucide-react';
import { ButtonLink } from '../../ui/ButtonLink';
import { AppFrame } from '../../previews/AppFrame';
import { CeoDashboardView } from '../../previews/Screens';
import { PlantLog } from '../../visuals/PlantLog';
import { lifecycle } from '../../../content/lifecycle';
import { site } from '../../../config/site';

export function HomeHero() {
  return (
    <section className="surface-ink relative isolate overflow-hidden pt-[4.5rem]" aria-labelledby="hero-heading">
      {/* Drafting grid, faded toward the edges */}
      <div
        aria-hidden="true"
        className="grid-blueprint pointer-events-none absolute inset-0 -z-10 opacity-70 [mask-image:radial-gradient(ellipse_80%_70%_at_30%_35%,black,transparent)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-[58%] -z-10 hidden w-px bg-white/[0.06] lg:block" />

      <div className="container-x relative">
        <div className="grid gap-12 pb-14 pt-14 sm:pt-20 lg:grid-cols-12 lg:gap-8 lg:pb-20 lg:pt-24">
          {/* Copy */}
          <div className="relative z-10 lg:col-span-7 xl:col-span-6">
            <p className="eyebrow hero-fade flex flex-wrap items-center gap-3 text-steel-300" style={{ animationDelay: '0.05s' }}>
              <span className="text-signal">CANARES ERP</span>
              <span aria-hidden="true" className="h-px w-8 bg-white/25" />
              <span>Manufacturing ERP &amp; factory management</span>
            </p>
            <h1 id="hero-heading" className="display-xl mt-8 text-white">
              <span className="hero-rise block" style={{ animationDelay: '0.12s' }}>
                Your entire factory.
              </span>
              <span className="hero-rise block text-steel-300" style={{ animationDelay: '0.24s' }}>
                One intelligent system<span className="text-signal">.</span>
              </span>
            </h1>
            <p className="lede hero-rise mt-8 max-w-xl text-steel-200" style={{ animationDelay: '0.38s' }}>
              CANARES ERP connects engineering, planning, procurement, production, quality, dispatch and finance — so every department works from the same live
              records, and routine coordination runs on schedules, rules and approvals instead of phone calls.
            </p>
            <div className="hero-rise mt-10 flex flex-wrap gap-3" style={{ animationDelay: '0.5s' }}>
              <ButtonLink to="/contact">Book a demo</ButtonLink>
              <ButtonLink to="/platform" variant="outline-light">
                Explore the platform
              </ButtonLink>
            </div>
            <dl className="hero-fade mt-14 grid max-w-xl grid-cols-3 border-t border-white/12" style={{ animationDelay: '0.75s' }}>
              {[
                { k: 'Integrated modules', v: site.facts.modules },
                { k: 'Features', v: site.facts.features },
                { k: 'User roles', v: site.facts.roles },
              ].map((f, i) => (
                <div key={f.k} className={i > 0 ? 'flex flex-col-reverse justify-end gap-1 border-l border-white/12 pl-4 pt-5 sm:pl-6' : 'flex flex-col-reverse justify-end gap-1 pt-5'}>
                  <dt className="label-mono text-steel-400">{f.k}</dt>
                  <dd className="text-4xl font-semibold tracking-tight text-white tabular sm:text-5xl" style={{ fontStretch: '90%' }}>
                    {f.v}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Product composition */}
          <div className="relative lg:col-span-5 xl:col-span-6">
            <div className="hero-slide-in relative hidden lg:absolute lg:-right-[18vw] lg:left-6 lg:top-4 lg:block xl:left-10" style={{ animationDelay: '0.35s' }}>
              <AppFrame title="CEO dashboard · Monday" active="dashboards" actingAs="Managing Director">
                <CeoDashboardView />
              </AppFrame>
            </div>
            <div className="hero-rise relative z-10 lg:absolute lg:-left-6 lg:top-[19rem] lg:w-[25rem] xl:-left-4 xl:top-[20rem]" style={{ animationDelay: '0.7s' }}>
              <PlantLog />
            </div>
          </div>
        </div>

        {/* Lifecycle strip */}
        <div className="hero-fade relative border-t border-white/10 py-8 lg:mt-16" style={{ animationDelay: '0.9s' }}>
          <div className="mb-5 flex items-center justify-between gap-4">
            <p className="label-mono text-steel-400">From engineering to finance — one connected flow</p>
            <Link to="/#lifecycle" className="label-mono hidden items-center gap-1.5 text-steel-300 hover:text-white sm:inline-flex">
              Explore the lifecycle <ArrowDown className="size-3" aria-hidden="true" />
            </Link>
          </div>
          <div className="relative">
            <div aria-hidden="true" className="absolute left-0 right-0 top-[0.4rem] hidden h-px bg-white/15 lg:block">
              <span className="strip-pulse absolute -top-[2px] h-[5px] w-16 -translate-x-full bg-gradient-to-r from-transparent to-signal" />
            </div>
            <ol className="grid grid-cols-4 gap-x-3 gap-y-6 lg:grid-cols-8">
              {lifecycle.map((s, i) => (
                <li key={s.id} className="relative">
                  <span aria-hidden="true" className="relative z-10 block size-[0.85rem] rounded-full border border-white/40 bg-ink-950">
                    <span className="absolute inset-[3px] rounded-full bg-signal" style={{ opacity: 0.35 + (i / lifecycle.length) * 0.65 }} />
                  </span>
                  <p className="mt-3 font-mono text-[0.65rem] tracking-[0.12em] text-steel-500">{s.code}</p>
                  <p className="mt-0.5 text-[0.95rem] font-semibold text-white">{s.name}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
