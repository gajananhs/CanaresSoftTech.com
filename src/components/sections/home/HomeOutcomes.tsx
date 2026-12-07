import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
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
          lede="The value of CANARES Factoryx is operational: fewer handoffs done by hand, fewer surprises, and one version of the truth for every decision."
          align="split"
        />
        <div className="mt-16 border-t border-ink-900 lg:mt-20">
          <div className="hidden grid-cols-12 gap-8 border-b border-line px-2 py-4 md:grid" aria-hidden="true">
            <p className="label-mono col-span-3 text-steel-500">Outcome</p>
            <p className="label-mono col-span-4 text-steel-500">Before</p>
            <p className="label-mono col-span-5 flex items-center gap-2 text-ink-900">
              <span className="size-1.5 rounded-full bg-signal" />
              With CANARES Factoryx
            </p>
          </div>
          <ul>
            {outcomes.map((o, i) => (
              <li
                key={o.title}
                className="group grid gap-3 border-b border-line py-7 transition-colors hover:bg-ivory md:grid-cols-12 md:gap-8 md:px-2 lg:py-8"
                data-reveal
              >
                <h3 className="flex items-baseline gap-3 md:col-span-3">
                  <span className="font-mono text-xs text-signal-700">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-xl font-semibold tracking-tight text-ink-950">{o.title}</span>
                </h3>
                <p className="text-[0.98rem] leading-relaxed text-steel-600 md:col-span-4">
                  <span className="label-mono mr-2 text-steel-500 md:hidden">Before</span>
                  {o.before}
                </p>
                <div className="flex gap-4 md:col-span-5">
                  <ArrowRight aria-hidden="true" className="mt-1 hidden size-4 shrink-0 text-signal transition-transform group-hover:translate-x-0.5 md:block" />
                  <div>
                    <p className="text-[0.98rem] font-medium leading-relaxed text-ink-900">
                      <span className="label-mono mr-2 font-normal text-signal-700 md:hidden">After</span>
                      {o.after}
                    </p>
                    <p className="mt-3 flex flex-wrap gap-1.5">
                      {o.modules.map((slug) => {
                        const m = moduleBySlug(slug);
                        return m ? (
                          <Link
                            key={slug}
                            to={`/modules/${slug}`}
                            className="rounded-[3px] border border-line bg-white px-1.5 py-0.5 font-mono text-[0.7rem] text-steel-600 transition-colors hover:border-ink-900/40 hover:text-ink-950"
                          >
                            {m.number} {m.shortName}
                          </Link>
                        ) : null;
                      })}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
