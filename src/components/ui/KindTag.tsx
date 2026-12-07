import { CalendarClock, GitBranch, Sparkles, UserCheck } from 'lucide-react';
import type { AutomationKind } from '../../content/automationKinds';
import { automationKinds } from '../../content/automationKinds';
import { cn } from '../../lib/cn';

const icons = { scheduled: CalendarClock, rule: GitBranch, approval: UserCheck, ai: Sparkles } as const;

const styles: Record<AutomationKind, { light: string; dark: string }> = {
  scheduled: { light: 'bg-info-soft text-[#2a5f8c]', dark: 'bg-info/15 text-[#9cc5e8]' },
  rule: { light: 'bg-paper-3 text-ink-800', dark: 'bg-white/10 text-steel-100' },
  approval: { light: 'bg-warn-soft text-[#7a5200]', dark: 'bg-warn/15 text-[#f1cd6e]' },
  ai: { light: 'bg-ok-soft text-[#1d6f57]', dark: 'bg-ok/15 text-[#8fd8bf]' },
};

interface KindTagProps {
  kind: AutomationKind;
  tone?: 'light' | 'dark';
  long?: boolean;
  className?: string;
}

/** Labels how an automated step works: scheduled, rule-based, human approval or AI. */
export function KindTag({ kind, tone = 'light', long = false, className }: KindTagProps) {
  const Icon = icons[kind];
  const info = automationKinds[kind];
  return (
    <span className={cn('kind-tag', styles[kind][tone], className)} title={info.description}>
      <Icon aria-hidden="true" className="size-3" strokeWidth={2} />
      {long ? info.label : info.short}
    </span>
  );
}

export const kindIcons = icons;
