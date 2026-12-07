import { Link } from 'react-router';
import { ArrowDown } from 'lucide-react';
import { ButtonLink } from '../../ui/ButtonLink';
import { AppFrame } from '../../previews/AppFrame';
import { CeoDashboardView } from '../../previews/Screens';
import { PlantLog } from '../../visuals/PlantLog';
import { lifecycle } from '../../../content/lifecycle';
import { site } from '../../../config/site';

/**
 * Homepage hero. A full-width editorial headline, the tagline set beside the supporting copy, and a
 * bright "stage" below that holds the product preview with the plant activity log floating over it.
 * The connected lifecycle strip closes the hero. Intro motion is CSS-only (no flashes, no JS needed).
 */
export function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden bg-canvas pt-[4.5rem]" aria-labelledby="hero-heading">
      <div
        aria-hidden="true"
        className="grid-blueprint pointer-events-none absolute inset-x-0 top-0 -z-10 h-[46rem] [mask-image:radial-gradient(ellipse_70%_80%_at_20%_0%,black,transparent_78%)]"
      />

      <div className="container-x relative">
        {/* Copy */}
        <div className="pt-12 sm:pt-16 lg:pt-20">
          <p className="eyebrow hero-fade flex flex-wrap items-center gap-x-3 gap-y-2" style={{ animationDelay: '0.05s' }}>
            <span className="text-signal-700">CANARES Factoryx</span>
            <span aria-hidden="true" className="h-3.5 w-px bg-ink-900/25" />
            <span className="text-steel-600">Intelligent manufacturing platform</span>
          </p>
          <h1
            id="hero-heading"
            className="mt-7 text-[clamp(2.7rem,6.1vw,6.35rem)] font-[620] leading-[0.96] tracking-[-0.038em] text-ink-950"
            style={{ fontStretch: '92%' }}
          >
            <span className="hero-rise block" style={{ animationDelay: '0.12s' }}>
              Your Entire Factory.
            </span>
            <span className="hero-rise block text-steel-600" style={{ animationDelay: '0.22s' }}>
              One Intelligent System<span className="text-signal">.</span>
            </span>
          </h1>

          <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-8">
            {/* Tagline */}
            <div className="hero-rise lg:col-span-5" style={{ animationDelay: '0.34s' }}>
              <p className="label-mono flex items-center gap-3 text-steel-500">
                <span aria-hidden="true" className="h-px w-8 bg-signal" />
                The CANARES Factoryx philosophy
              </p>
              <p className="mt-5 text-[clamp(1.6rem,2.5vw,2.35rem)] font-semibold leading-[1.12] tracking-[-0.022em]" style={{ fontStretch: '96%' }}>
                <span className="flex items-baseline gap-3 text-ink-950">
                  <span aria-hidden="true" className="relative -top-[0.12em] inline-block size-[0.42em] shrink-0 rounded-[2px] bg-signal" />
                  Human mind leads.
                </span>
                <span className="mt-1 flex items-baseline gap-3 text-blue">
                  <span aria-hidden="true" className="relative -top-[0.12em] inline-block size-[0.42em] shrink-0 rounded-full bg-blue" />
                  Agents deliver.
                </span>
              </p>
            </div>

            {/* Supporting copy + actions */}
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="lede hero-rise max-w-xl text-steel-600" style={{ animationDelay: '0.42s' }}>
                Connect engineering, procurement, production, inventory, quality, sales and business operations through one intelligent manufacturing platform
                powered by connected workflows and automation.
              </p>
              <div className="hero-rise mt-9 flex flex-wrap gap-3" style={{ animationDelay: '0.52s' }}>
                <ButtonLink to="/contact">Book a Demo</ButtonLink>
                <ButtonLink to="/platform" variant="secondary">
                  Explore the Platform
                </ButtonLink>
              </div>
              <dl className="hero-fade mt-12 grid max-w-xl grid-cols-3 border-t border-line" style={{ animationDelay: '0.7s' }}>
                {[
                  { k: 'Integrated modules', v: site.facts.modules },
                  { k: 'Features', v: site.facts.features },
                  { k: 'User roles', v: site.facts.roles },
                ].map((f, i) => (
                  <div key={f.k} className={i > 0 ? 'flex flex-col-reverse justify-end gap-1 border-l border-line pl-4 pt-5 sm:pl-6' : 'flex flex-col-reverse justify-end gap-1 pt-5'}>
                    <dt className="label-mono text-steel-500">{f.k}</dt>
                    <dd className="text-4xl font-semibold tracking-tight text-ink-950 tabular sm:text-[2.75rem]" style={{ fontStretch: '90%' }}>
                      {f.v}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Product stage */}
        <div className="relative mt-14 lg:mt-20">
          <div aria-hidden="true" className="absolute inset-0 -z-10 rounded-t-[18px] border border-b-0 border-line bg-haze">
            <div className="grid-paper absolute inset-0 rounded-t-[18px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
          </div>
          <div className="relative px-4 pt-4 md:px-8 md:pt-10 lg:px-14 lg:pt-14 xl:px-20">
            <div className="hero-slide-in relative hidden md:block" style={{ animationDelay: '0.35s' }}>
              <AppFrame title="CEO dashboard · Monday" active="dashboards" actingAs="Managing Director">
                <CeoDashboardView />
              </AppFrame>
            </div>
            <div
              className="hero-rise relative z-10 md:absolute md:-bottom-6 md:left-2 md:w-[23rem] lg:-left-4 lg:bottom-auto lg:top-[17rem] lg:w-[24rem] xl:-left-8"
              style={{ animationDelay: '0.7s' }}
            >
              <PlantLog />
            </div>
          </div>

          {/* Lifecycle strip */}
          <div className="hero-fade relative mt-4 border border-line bg-white px-4 py-8 md:mt-14 md:px-8 lg:px-14 xl:px-20" style={{ animationDelay: '0.9s' }}>
            <div className="mb-5 flex items-center justify-between gap-4">
              <p className="label-mono text-steel-500">From engineering to finance — one connected flow</p>
              <Link to="/#lifecycle" className="label-mono hidden items-center gap-1.5 text-steel-600 hover:text-ink-950 sm:inline-flex">
                Explore the lifecycle <ArrowDown className="size-3" aria-hidden="true" />
              </Link>
            </div>
            <div className="relative">
              <div aria-hidden="true" className="absolute left-0 right-0 top-[0.4rem] hidden h-px bg-line-strong lg:block">
                <span className="strip-pulse absolute -top-px h-[3px] w-12 -translate-x-full rounded-full bg-signal" />
              </div>
              <ol className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4 lg:grid-cols-8">
                {lifecycle.map((s, i) => (
                  <li key={s.id} className="relative min-w-0">
                    <span aria-hidden="true" className="relative z-10 block size-[0.85rem] rounded-full border border-line-strong bg-white">
                      <span className="absolute inset-[3px] rounded-full bg-signal" style={{ opacity: 0.3 + (i / lifecycle.length) * 0.7 }} />
                    </span>
                    <p className="mt-3 font-mono text-[0.65rem] tracking-[0.12em] text-steel-500">{s.code}</p>
                    <p className="mt-0.5 text-[0.95rem] font-semibold text-ink-900">{s.name}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
