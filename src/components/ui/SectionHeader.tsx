import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

interface SectionHeaderProps {
  eyebrow?: string;
  index?: string;
  title: ReactNode;
  lede?: ReactNode;
  /** @deprecated Single light theme; kept for compatibility and ignored. */
  tone?: 'light' | 'dark';
  align?: 'left' | 'split';
  size?: 'xl' | 'lg';
  as?: 'h1' | 'h2';
  className?: string;
  children?: ReactNode;
}

/**
 * Section opener: mono index + eyebrow, a large heading, and an optional lede.
 * `split` places the lede in a narrower column beside the heading on wide screens.
 */
export function SectionHeader({
  eyebrow,
  index,
  title,
  lede,
  align = 'left',
  size = 'xl',
  as: Heading = 'h2',
  className,
  children,
}: SectionHeaderProps) {
  return (
    <header
      className={cn(
        align === 'split' ? 'grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12' : 'max-w-4xl',
        className,
      )}
    >
      <div className={cn(align === 'split' && 'lg:col-span-7')}>
        {(eyebrow || index) && (
          <p className="eyebrow mb-6 flex items-center gap-3 text-steel-600" data-reveal>
            {index && <span className="text-signal-700">{index}</span>}
            {index && eyebrow && <span aria-hidden="true" className="h-px w-8 bg-signal/60" />}
            {eyebrow && <span>{eyebrow}</span>}
          </p>
        )}
        <Heading
          className={cn(size === 'xl' ? 'heading-xl' : 'heading-lg', 'text-ink-950 text-balance')}
          data-reveal
        >
          {title}
        </Heading>
      </div>
      {(lede || children) && (
        <div className={cn(align === 'split' ? 'lg:col-span-5 lg:pb-2' : 'mt-6 max-w-2xl')} data-reveal data-reveal-delay="0.1">
          {lede && <p className="lede text-pretty text-steel-600">{lede}</p>}
          {children}
        </div>
      )}
    </header>
  );
}
