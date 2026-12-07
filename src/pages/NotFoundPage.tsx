import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { ButtonLink } from '../components/ui/ButtonLink';

const destinations = [
  { to: '/platform', label: 'Platform', text: 'How the platform connects every department.' },
  { to: '/modules', label: 'Modules', text: 'All 18 modules and their capabilities.' },
  { to: '/automation', label: 'AI & Automation', text: 'Twelve automation workflows, step by step.' },
  { to: '/industries', label: 'Industries', text: 'Where CANARES Factoryx fits in manufacturing.' },
  { to: '/integrations', label: 'Integrations', text: 'Tally, IndiaMART, WhatsApp and more.' },
  { to: '/security', label: 'Security', text: 'Roles, permissions and administration.' },
];

export default function NotFoundPage() {
  return (
    <section className="relative isolate overflow-hidden bg-canvas pt-[4.5rem]">
      <div
        aria-hidden="true"
        className="grid-blueprint pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_80%_90%_at_15%_0%,black,transparent_75%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-[38%] border-l border-line bg-ivory lg:block" />
      <div className="container-x grid gap-16 pb-24 pt-14 sm:pt-20 lg:grid-cols-12 lg:items-center lg:pb-32">
        <div className="lg:col-span-6">
          <p
            aria-hidden="true"
            className="hero-fade select-none text-[clamp(6.5rem,15vw,12rem)] font-semibold leading-[0.8] tracking-[-0.06em] text-transparent [-webkit-text-stroke:1.5px_var(--color-line-strong)]"
            style={{ fontStretch: '85%' }}
          >
            4<span className="[-webkit-text-stroke-color:var(--color-signal)]">0</span>4
          </p>
          <p className="label-mono hero-fade mt-10 flex items-center gap-3 text-signal-700">
            <span aria-hidden="true" className="h-px w-8 bg-signal" />
            Error 404 · Route not found
          </p>
          <h1 className="display-lg hero-rise mt-6 text-balance text-ink-950">This page is not on the production plan.</h1>
          <p className="lede hero-rise mt-6 max-w-xl text-steel-600" style={{ animationDelay: '0.1s' }}>
            The page you were looking for has moved, or the address is not quite right. These routes will get you back on track.
          </p>
          <div className="hero-rise mt-10 flex flex-wrap gap-3" style={{ animationDelay: '0.2s' }}>
            <ButtonLink to="/">Back to home</ButtonLink>
            <ButtonLink to="/contact" variant="secondary" arrow={false}>
              Book a demo
            </ButtonLink>
          </div>
        </div>
        <nav aria-label="Popular pages" className="hero-slide-in lg:col-span-5 lg:col-start-8" style={{ animationDelay: '0.2s' }}>
          <div className="overflow-hidden rounded-[10px] border border-line bg-white shadow-float">
            <div aria-hidden="true" className="flex items-center justify-between border-b border-line bg-ivory px-5 py-3 sm:px-6">
              <span className="label-mono text-steel-500">Popular pages</span>
              <span className="flex gap-1.5">
                <span className="size-1.5 rounded-full bg-line-strong" />
                <span className="size-1.5 rounded-full bg-line-strong" />
                <span className="size-1.5 rounded-full bg-signal" />
              </span>
            </div>
            <ul className="divide-y divide-line">
              {destinations.map((d) => (
                <li key={d.to}>
                  <Link to={d.to} className="group flex items-center justify-between gap-6 px-5 py-4 transition-colors hover:bg-ivory sm:px-6">
                    <span className="min-w-0">
                      <span aria-hidden="true" className="block font-mono text-[0.68rem] text-steel-500 transition-colors group-hover:text-signal-700">
                        {d.to}
                      </span>
                      <span className="mt-1 block text-lg font-semibold text-ink-950">{d.label}</span>
                      <span className="mt-0.5 block text-sm text-steel-600">{d.text}</span>
                    </span>
                    <ArrowRight
                      className="size-5 shrink-0 text-steel-400 transition-transform group-hover:translate-x-1 group-hover:text-ink-950"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>
    </section>
  );
}
