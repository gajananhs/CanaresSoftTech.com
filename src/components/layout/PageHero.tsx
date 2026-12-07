import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { ChevronRight } from 'lucide-react';
import { cn } from '../../lib/cn';

interface Crumb {
  label: string;
  to?: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  crumbs?: Crumb[];
  actions?: ReactNode;
  aside?: ReactNode;
  children?: ReactNode;
  className?: string;
}

/**
 * Inner-page hero on the light canvas: breadcrumbs, an orange-ruled eyebrow, a large editorial
 * heading and lede, with an optional visual. A faint drafting grid sits behind the content and the
 * section closes on a hairline.
 */
export function PageHero({ eyebrow, title, lede, crumbs, actions, aside, children, className }: PageHeroProps) {
  return (
    <section className={cn('relative isolate overflow-hidden border-b border-line bg-canvas pt-[4.5rem]', className)}>
      <div
        aria-hidden="true"
        className="grid-blueprint pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_75%_90%_at_15%_0%,black,transparent_75%)]"
      />
      {aside && <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-[36%] border-l border-line bg-mist/80 lg:block" />}
      <div className="container-x pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-24">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="hero-fade mb-12">
            <ol className="flex flex-wrap items-center gap-1.5 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-steel-500">
              <li>
                <Link to="/" className="hover:text-ink-950">
                  Home
                </Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  <ChevronRight aria-hidden="true" className="size-3 text-steel-400" />
                  {c.to ? (
                    <Link to={c.to} className="hover:text-ink-950">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-ink-900">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className={cn('grid gap-12', aside ? 'lg:grid-cols-12 lg:items-center lg:gap-10' : undefined)}>
          <div className={cn(aside ? 'lg:col-span-6' : 'max-w-5xl')}>
            <p className="eyebrow hero-fade flex items-center gap-3 text-signal-700">
              <span aria-hidden="true" className="h-px w-8 bg-signal" />
              {eyebrow}
            </p>
            <h1 className="display-lg hero-rise mt-6 text-balance text-ink-950" style={{ animationDelay: '0.08s' }}>
              {title}
            </h1>
            {lede && (
              <p className="lede hero-rise mt-7 max-w-2xl text-steel-600" style={{ animationDelay: '0.18s' }}>
                {lede}
              </p>
            )}
            {actions && (
              <div className="hero-rise mt-9 flex flex-wrap gap-3" style={{ animationDelay: '0.28s' }}>
                {actions}
              </div>
            )}
          </div>
          {aside && (
            <div className="hero-slide-in lg:col-span-6" style={{ animationDelay: '0.25s' }}>
              {aside}
            </div>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
