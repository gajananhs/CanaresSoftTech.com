/**
 * How each step of work is carried out. "Human mind leads. Agents deliver." — people set direction,
 * make the decisions and approve; agents (scheduled workflows, rule-based automation and AI agents)
 * carry out the work. Every step on the site is labelled with one of these, so ordinary rule-based
 * or scheduled automation is never presented as AI.
 */
export type AutomationKind = 'decision' | 'approval' | 'ai' | 'rule' | 'scheduled';

/** Which side of "Human mind leads. Agents deliver." a kind belongs to. */
export type KindSide = 'human' | 'agent';

export interface AutomationKindInfo {
  id: AutomationKind;
  side: KindSide;
  label: string;
  short: string;
  description: string;
}

export const automationKinds: Record<AutomationKind, AutomationKindInfo> = {
  decision: {
    id: 'decision',
    side: 'human',
    label: 'Human decision',
    short: 'Human-led',
    description:
      'People lead. They set direction, make judgements and do the skilled work — releasing a design, recording an inspection, prioritising orders. The system gives them the information and records what they decide.',
  },
  approval: {
    id: 'approval',
    side: 'human',
    label: 'Approval checkpoint',
    short: 'Approval',
    description:
      'A formal checkpoint where work waits for the accountable person. The request is routed to the right approver, notified by email and the outcome recorded.',
  },
  ai: {
    id: 'ai',
    side: 'agent',
    label: 'AI agent',
    short: 'AI agent',
    description:
      'Uses machine intelligence to prepare work or a recommendation for a person to review. It does not make unattended decisions, and it is always labelled as AI.',
  },
  rule: {
    id: 'rule',
    side: 'agent',
    label: 'Rule-based automation',
    short: 'Rule-based',
    description:
      'Triggered by an event or condition you define, such as a failed inspection or stock falling below its reorder level. Same input, same result, every time.',
  },
  scheduled: {
    id: 'scheduled',
    side: 'agent',
    label: 'Scheduled workflow',
    short: 'Scheduled',
    description: 'Runs on a fixed timetable — every hour, every morning — whether or not anyone remembers to start it.',
  },
};

export const automationKindOrder: AutomationKind[] = ['decision', 'approval', 'ai', 'rule', 'scheduled'];

export const humanKinds: AutomationKind[] = ['decision', 'approval'];
export const agentKinds: AutomationKind[] = ['ai', 'rule', 'scheduled'];
