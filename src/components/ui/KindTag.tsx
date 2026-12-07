import { Bot, CalendarClock, Compass, GitBranch, UserCheck } from 'lucide-react';
import type { AutomationKind } from '../../content/automationKinds';
import { automationKinds } from '../../content/automationKinds';
import { cn } from '../../lib/cn';

const icons = { decision: Compass, approval: UserCheck, ai: Bot, rule: GitBranch, scheduled: CalendarClock } as const;

/**
 * Orange family = people ("Human mind leads"), blue family = agents ("Agents deliver").
 * Within each family the fill differs, and every tag carries an icon and a text label,
 * so the meaning never depends on colour alone.
 */
const styles: Record<AutomationKind, string> = {
  decision: 'bg-signal-soft text-signal-700',
  approval: 'bg-white text-signal-700 ring-1 ring-inset ring-signal/45',
  ai: 'bg-blue text-white',
  rule: 'bg-blue-soft text-blue-700',
  scheduled: 'bg-white text-blue-700 ring-1 ring-inset ring-blue/40',
};

interface KindTagProps {
  kind: AutomationKind;
  /** @deprecated The site uses a single light theme; kept for compatibility. */
  tone?: 'light' | 'dark';
  long?: boolean;
  className?: string;
}

/** Labels how a step is carried out: human decision, approval checkpoint, AI agent, rule-based or scheduled. */
export function KindTag({ kind, long = false, className }: KindTagProps) {
  const Icon = icons[kind];
  const info = automationKinds[kind];
  return (
    <span className={cn('kind-tag', styles[kind], className)} title={info.description}>
      <Icon aria-hidden="true" className="size-3" strokeWidth={2} />
      {long ? info.label : info.short}
    </span>
  );
}

export const kindIcons = icons;
export const kindStyles = styles;
