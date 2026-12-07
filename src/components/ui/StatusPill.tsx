import type { Tone } from '../../content/modules';
import { cn } from '../../lib/cn';

export function StatusPill({ tone = 'neutral', children, className }: { tone?: Tone; children: React.ReactNode; className?: string }) {
  return <span className={cn('pill', `pill-${tone}`, className)}>{children}</span>;
}

/** Infer a status tone from common workflow words used in previews. */
export function toneFor(label: string): Tone {
  const l = label.toLowerCase();
  if (/(late|short|reject|on hold|follow-up|alert|blocked|failed)/.test(l)) return 'alert';
  if (/(risk|low|review|rework|approval|pending|permission|part paid|near limit|due today|quoted|in production|testing|claims)/.test(l)) return 'warn';
  if (/(track|ok|pass|approved|confirmed|covered|paid|delivered|finished|done|chosen|present|active|won|synced|generated)/.test(l)) return 'ok';
  if (/(sent|transit|issued|new|published|assembly|open|leave|updates|edit)/.test(l)) return 'info';
  return 'neutral';
}
