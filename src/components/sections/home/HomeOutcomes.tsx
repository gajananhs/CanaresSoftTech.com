import { Link } from 'react-router';
import { SectionHeader } from '../../ui/SectionHeader';
import { outcomes } from '../../../content/home';
import { moduleBySlug } from '../../../content/modules';

/** Section 12 — business outcomes, described qualitatively (no invented measurements). */
export function HomeOutcomes() {
  return (
    <section className="bg-white py-24 sm:py-32 lg:py-40" aria-labelledby="outcomes-heading">
      <div className="container-x">
        <SectionHeader
          index="11"
          eyebrow="Business outcomes"
          title={<span id="outcomes-heading">What changes when the factory runs on one system.</span>}
          lede="The value of CANARES ERP is operational: fewer handoffs done by hand, fewer surprises, and one version of the truth for every decision."
          align="split"
        />
        <div className="mt-16 border-t border-ink-900/15">
          <div className="hidden grid-cols-12 gap-8 border-b border-ink-900/10 py-4 md:grid" aria-hidden="true">
            <p className="label-mono col-span-3 text-steel-500">Outcome</p>
            <p className="label-mono col-span-4 text-steel-500">Before</p>
            <p className="label-mono col-span-5 text-steel-500">With CANARES ERP</p>
          </div>
          <ul>
            {outcomes.map((o, i) => (
              <li key={o.title} className="group grid gap-3 border-b border-ink-900/10 py-7 transition-colors hover:bg-paper md:grid-cols-12 md:gap-8 md:px-2" data-reveal>
                <h3 className="flex items-baseline gap-3 md:col-span-3">
                  <span className="font-mono text-xs text-signal-700">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-xl font-semibold tracking-tight text-ink-950">{o.title}</span>
                </h3>
                <p className="text-[0.98rem] leading-relaxed text-ink-500 md:col-span-4">
                  <span className="label-mono mr-2 text-steel-400 md:hidden">Before</span>
                  {o.before}
                </p>
                <div className="md:col-span-5">
                  <p className="text-[0.98rem] leading-relaxed text-ink-900">
                    <span className="label-mono mr-2 text-signal-700 md:hidden">After</span>
                    {o.after}
                  </p>
                  <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
                    {o.modules.map((slug) => {
                      const m = moduleBySlug(slug);
                      return m ? (
                        <Link key={slug} to={`/modules/${slug}`} className="font-mono text-[0.7rem] text-steel-500 underline-offset-4 hover:text-ink-950 hover:underline">
                          {m.number} {m.shortName}
                        </Link>
                      ) : null;
                    })}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
