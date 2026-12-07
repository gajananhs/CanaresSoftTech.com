import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { site } from '../../config/site';

interface CtaBandProps {
  title?: string;
  text?: string;
}

/** Final conversion band, used at the end of every page: a calm blue-grey field with an orange rule. */
export function CtaBand({
  title = 'See your factory running on CANARES Factoryx.',
  text = 'Book a demonstration and we will walk through the modules and workflows that matter to your plant — from engineering and procurement to dispatch and Tally.',
}: CtaBandProps) {
  return (
    <section className="relative overflow-hidden border-t border-line bg-haze" aria-labelledby="cta-heading">
      <div aria-hidden="true" className="grid-blueprint pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_left,black,transparent_60%)]" />
      <div className="container-x relative grid gap-10 py-20 sm:py-24 lg:grid-cols-12 lg:items-end lg:py-28">
        <div className="relative lg:col-span-8 lg:pl-10">
          <span aria-hidden="true" className="absolute inset-y-1 left-0 hidden w-[3px] rounded-full bg-signal lg:block" />
          <p className="eyebrow text-signal-700" data-reveal>
            Book a demo
          </p>
          <h2 id="cta-heading" className="display-lg mt-6 text-balance text-ink-950" data-reveal>
            {title}
          </h2>
          <p className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[0.78rem] uppercase tracking-[0.12em] text-steel-600" data-reveal>
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="size-2 rounded-full bg-signal" />
              {site.tagline.split('. ')[0]}.
            </span>
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="size-2 rounded-full bg-blue" />
              {site.tagline.split('. ')[1]}
            </span>
          </p>
        </div>
        <div className="lg:col-span-4" data-reveal>
          <p className="text-[1.05rem] leading-relaxed text-ink-700">{text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact" className="btn btn-primary">
              Book a demo <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
            </Link>
            <Link to="/modules" className="btn btn-secondary">
              Explore modules
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
