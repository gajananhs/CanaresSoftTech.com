/**
 * How an automated step actually works. Every automation on the site is labelled with one of these,
 * so ordinary rule-based or scheduled automation is never presented as AI.
 */
export type AutomationKind = 'scheduled' | 'rule' | 'approval' | 'ai';

export interface AutomationKindInfo {
  id: AutomationKind;
  label: string;
  short: string;
  description: string;
}

export const automationKinds: Record<AutomationKind, AutomationKindInfo> = {
  scheduled: {
    id: 'scheduled',
    label: 'Scheduled automation',
    short: 'Scheduled',
    description: 'Runs on a fixed timetable — every hour, every morning — whether or not anyone remembers to start it.',
  },
  rule: {
    id: 'rule',
    label: 'Rule-based automation',
    short: 'Rule-based',
    description: 'Triggered by an event or condition you define, such as a failed inspection or stock falling below its reorder level. Same input, same result, every time.',
  },
  approval: {
    id: 'approval',
    label: 'Human approval',
    short: 'Approval',
    description: 'A person makes the decision. The system routes the request to the right approver, notifies them by email and records the outcome.',
  },
  ai: {
    id: 'ai',
    label: 'AI-powered',
    short: 'AI',
    description: 'Uses machine intelligence to assist a person. Output is a suggestion to review, never an unattended decision.',
  },
};

export const automationKindOrder: AutomationKind[] = ['scheduled', 'rule', 'approval', 'ai'];
