import { cn } from '../../lib/cn';

interface LogoProps {
  /** `dark` = charcoal wordmark for light backgrounds (default); `light` = white wordmark. */
  tone?: 'light' | 'dark';
  size?: 'md' | 'lg';
  className?: string;
}

/**
 * CANARES Factoryx brand lockup: the CANARES wordmark (wide, heavy, tracked) beside the
 * Factoryx product name (condensed, lighter, with an orange "x"), separated by a hairline.
 * Every usage on the site goes through this component, so swapping in official logo artwork
 * later is a single change. See README.md → "Assets and information to replace".
 */
export function Logo({ tone = 'dark', size = 'md', className }: LogoProps) {
  const light = tone === 'light';
  const big = size === 'lg';
  return (
    <span className={cn('inline-flex select-none items-center', big ? 'gap-3.5' : 'gap-2.5', className)} role="img" aria-label="CANARES Factoryx">
      <span
        aria-hidden="true"
        className={cn('leading-none tracking-[0.075em]', big ? 'text-[1.5rem]' : 'text-[1.08rem]', light ? 'text-white' : 'text-ink-950')}
        style={{ fontWeight: 780, fontStretch: '122%' }}
      >
        CANARES
      </span>
      <span aria-hidden="true" className={cn('w-px', big ? 'h-6' : 'h-[1.05rem]', light ? 'bg-white/35' : 'bg-ink-900/25')} />
      <span
        aria-hidden="true"
        className={cn('leading-none tracking-[-0.012em]', big ? 'text-[1.6rem]' : 'text-[1.16rem]', light ? 'text-white' : 'text-ink-800')}
        style={{ fontWeight: 460, fontStretch: '88%' }}
      >
        Factory
        <span className="text-signal" style={{ fontWeight: 700 }}>
          x
        </span>
      </span>
    </span>
  );
}
