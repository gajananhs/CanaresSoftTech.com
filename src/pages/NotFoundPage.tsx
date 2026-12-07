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
    <section className="surface-ink relative isolate overflow-hidden pt-[4.5rem]">
      <div aria-hidden="true" className="grid-blueprint pointer-events-none absolute inset-0 -z-10 opacity-50" />
      <div className="container-x grid gap-16 pb-24 pt-16 sm:pt-24 lg:grid-cols-12 lg:pb-32">
        <div className="lg:col-span-6">
          <p className="label-mono text-signal">Error 404 · Route not found</p>
          <h1 className="display-lg mt-6 text-white">This page is not on the production plan.</h1>
          <p className="lede mt-6 text-steel-300">The page you were looking for has moved, or the address is not quite right. These routes will get you back on track.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink to="/">Back to home</ButtonLink>
            <ButtonLink to="/contact" variant="outline-light" arrow={false}>
              Book a demo
            </ButtonLink>
          </div>
        </div>
        <nav aria-label="Popular pages" className="lg:col-span-5 lg:col-start-8">
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {destinations.map((d) => (
              <li key={d.to}>
                <Link to={d.to} className="group flex items-center justify-between gap-6 py-5">
                  <span>
                    <span className="block text-lg font-semibold text-white">{d.label}</span>
                    <span className="mt-0.5 block text-sm text-steel-400">{d.text}</span>
                  </span>
                  <ArrowRight className="size-5 shrink-0 text-steel-500 transition-transform group-hover:translate-x-1 group-hover:text-signal" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
