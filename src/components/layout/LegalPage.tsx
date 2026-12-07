import type { ReactNode } from 'react';
import { PageHero } from './PageHero';

export interface LegalSection {
  id: string;
  title: string;
  body: ReactNode;
}

/** Shared layout for the privacy notice and website terms: hero, contents list and prose. */
export function LegalPage({ crumb, eyebrow, title, lede, sections }: { crumb: string; eyebrow: string; title: string; lede: string; sections: LegalSection[] }) {
  return (
    <>
      <PageHero crumbs={[{ label: crumb }]} eyebrow={eyebrow} title={title} lede={lede} />
      <section className="bg-white py-16 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <nav aria-label="On this page" className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="label-mono text-steel-500">On this page</p>
              <ol className="mt-4 space-y-1 border-l border-line">
                {sections.map((s, i) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="-ml-px block border-l-2 border-transparent py-1 pl-4 text-sm text-ink-700 transition-colors hover:border-signal hover:text-ink-950">
                      <span className="mr-2 font-mono text-[0.7rem] text-steel-500">{String(i + 1).padStart(2, '0')}</span>
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>
          <div className="max-w-3xl lg:col-span-8 lg:col-start-5">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-28 border-t border-line py-10 first:border-t-0 first:pt-0">
                <p className="font-mono text-xs text-signal-700">{String(i + 1).padStart(2, '0')}</p>
                <h2 id={`${s.id}-h`} className="heading-md mt-2 text-ink-950">
                  {s.title}
                </h2>
                <div className="prose-legal mt-5 space-y-4 text-[1.02rem] leading-relaxed text-ink-700">{s.body}</div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
