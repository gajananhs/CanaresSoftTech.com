import { cn } from '../../lib/cn';

/**
 * Honest labelling for UI previews: these are recreated interfaces with sample data, not
 * screenshots. Replace with real screenshots when available (see README).
 */
export function PreviewNote({ tone = 'dark', className, children }: { tone?: 'light' | 'dark'; className?: string; children?: React.ReactNode }) {
  return (
    <p className={cn('label-mono flex items-center gap-2', tone === 'light' ? 'text-steel-400' : 'text-steel-500', className)}>
      <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-signal" />
      {children ?? 'Interface preview · illustrative sample data'}
    </p>
  );
}
