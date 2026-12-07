import { cn } from '../../lib/cn';

/**
 * Honest labelling for UI previews: these are recreated interfaces with sample data, not
 * screenshots. Replace with real screenshots when available (see README).
 */
export function PreviewNote({ className, children }: { /** @deprecated ignored */ tone?: 'light' | 'dark'; className?: string; children?: React.ReactNode }) {
  return (
    <p className={cn('label-mono flex items-center gap-2 text-steel-500', className)}>
      <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-signal" />
      {children ?? 'Interface preview · illustrative sample data'}
    </p>
  );
}
