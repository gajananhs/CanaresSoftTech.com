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

/** Inner-page hero: breadcrumbs, eyebrow, large heading, lede and an optional visual. */
export function PageHero({ eyebrow, title, lede, crumbs, actions, aside, children, className }: PageHeroProps) {
  return (
    <section className={cn('surface-ink relative isolate overflow-hidden pt-[4.5rem]', className)}>
      <div aria-hidden="true" className="grid-blueprint pointer-events-none absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_70%_80%_at_20%_20%,black,transparent)]" />
      <div className="container-x pb-16 pt-12 sm:pb-24 sm:pt-16 lg:pb-28">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="hero-fade mb-12">
            <ol className="flex flex-wrap items-center gap-1.5 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-steel-400">
              <li>
                <Link to="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  <ChevronRight aria-hidden="true" className="size-3 text-steel-500" />
                  {c.to ? (
                    <Link to={c.to} className="hover:text-white">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-steel-200">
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
            <p className="eyebrow hero-fade text-signal">{eyebrow}</p>
            <h1 className="display-lg hero-rise mt-6 text-balance text-white" style={{ animationDelay: '0.08s' }}>
              {title}
            </h1>
            {lede && (
              <p className="lede hero-rise mt-7 max-w-2xl text-steel-200" style={{ animationDelay: '0.18s' }}>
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
