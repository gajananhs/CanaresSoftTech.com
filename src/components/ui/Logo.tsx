import { cn } from '../../lib/cn';

interface LogoProps {
  tone?: 'light' | 'dark';
  className?: string;
}

/**
 * Typographic wordmark used until the official CANARES logo artwork is supplied.
 * Replace the contents of this component with the official SVG logo — every usage on the site
 * goes through here. See README.md → "Assets to replace".
 */
export function Logo({ tone = 'light', className }: LogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5 select-none', className)} aria-label="CANARES ERP">
      <span
        aria-hidden="true"
        className={cn('text-[1.14rem] leading-none tracking-[0.06em]', tone === 'light' ? 'text-white' : 'text-ink-950')}
        style={{ fontWeight: 760, fontStretch: '118%' }}
      >
        CANARES
      </span>
      <span aria-hidden="true" className={cn('h-4 w-px', tone === 'light' ? 'bg-white/30' : 'bg-ink-900/30')} />
      <span
        aria-hidden="true"
        className={cn('font-mono text-[0.7rem] font-medium leading-none tracking-[0.18em]', tone === 'light' ? 'text-signal' : 'text-signal-700')}
      >
        ERP
      </span>
    </span>
  );
}
