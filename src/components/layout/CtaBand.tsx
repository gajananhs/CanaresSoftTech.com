import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';

interface CtaBandProps {
  title?: string;
  text?: string;
}

/** Final conversion band, used at the end of every page. */
export function CtaBand({
  title = 'See your factory running on CANARES ERP.',
  text = 'Book a demonstration and we will walk through the modules and workflows that matter to your plant — from engineering and procurement to dispatch and Tally.',
}: CtaBandProps) {
  return (
    <section className="relative overflow-hidden bg-signal text-ink-950" aria-labelledby="cta-heading">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.18] [background-image:repeating-linear-gradient(135deg,#070b0f_0,#070b0f_1px,transparent_1px,transparent_14px)] [mask-image:linear-gradient(to_left,black,transparent_65%)]"
      />
      <div className="container-x relative grid gap-10 py-20 sm:py-24 lg:grid-cols-12 lg:items-end lg:py-28">
        <div className="lg:col-span-8">
          <p className="eyebrow text-ink-900/70" data-reveal>
            Book a demo
          </p>
          <h2 id="cta-heading" className="display-lg mt-6 text-balance" data-reveal>
            {title}
          </h2>
        </div>
        <div className="lg:col-span-4" data-reveal>
          <p className="text-[1.05rem] leading-relaxed text-ink-900">{text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact" className="btn btn-dark">
              Book a demo <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
            </Link>
            <Link to="/modules" className="btn btn-outline-dark">
              Explore modules
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
