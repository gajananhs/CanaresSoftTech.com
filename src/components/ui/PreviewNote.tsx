import { cn } from '../../lib/cn';

/**
 * Honest labelling for UI previews: these are recreated interfaces with sample data, not
 * screenshots. Replace with real screenshots when available (see README).
 */
export function PreviewNote({ className, children }: { /** @deprecated ignored */ tone?: 'light' | 'dark'; className?: string; children?: React.ReactNode }) {
  return (
    <p className={cn('label-mono flex items-start gap-2 leading-[1.5] text-steel-500', className)}>
      <span aria-hidden="true" className="mt-[0.42em] inline-block size-1.5 shrink-0 rounded-full bg-signal" />
      {children ?? 'Interface preview · illustrative sample data'}
    </p>
  );
}
