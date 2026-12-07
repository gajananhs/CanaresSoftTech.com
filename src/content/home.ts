/** Narrative content for the homepage. */

export interface Challenge {
  id: string;
  time: string;
  title: string;
  story: string;
  cost: string;
}

/** "A day in a disconnected factory" — the problems, told in sequence. */
export const challenges: Challenge[] = [
  {
    id: 'disconnected',
    time: '08:30',
    title: 'Disconnected departments',
    story: 'Sales confirmed a rush order yesterday. Production hears about it in the morning meeting. Purchase hears about it at lunch.',
    cost: 'Every department works from its own version of the order.',
  },
  {
    id: 'procurement',
    time: '09:45',
    title: 'Manual procurement',
    story: 'A buyer checks stock against three spreadsheets, writes an indent, and starts phoning suppliers to ask whether last week’s order was accepted.',
    cost: 'Shortages are found late and chased by hand.',
  },
  {
    id: 'inventory',
    time: '11:10',
    title: 'Inventory inaccuracies',
    story: 'The system says forty in stock. The rack holds twelve. The rest were issued to another job and never recorded.',
    cost: 'Nobody trusts the stock figure, so everyone double-checks it.',
  },
  {
    id: 'approvals',
    time: '13:20',
    title: 'Approval bottlenecks',
    story: 'An urgent purchase order is waiting for a signature. The approver is at a customer site. Nobody knows which desk the file is on.',
    cost: 'Work stops while paper waits.',
  },
  {
    id: 'delays',
    time: '15:00',
    title: 'Production delays',
    story: 'Assembly stops: one component is missing and an inspection result is still pending. The line supervisor finds out by walking the floor.',
    cost: 'Delivery dates slip one small delay at a time.',
  },
  {
    id: 'admin',
    time: '17:30',
    title: 'Repetitive administrative work',
    story: 'Dispatch writes packing lists by hand. Accounts re-types today’s invoices into Tally. A supervisor compiles the daily report from memory.',
    cost: 'Skilled people spend their day on re-entry.',
  },
  {
    id: 'visibility',
    time: '20:00',
    title: 'No real-time visibility',
    story: 'The managing director asks a simple question — which orders will miss their date this week? — and the answer arrives tomorrow, assembled from five spreadsheets.',
    cost: 'Leadership decides on yesterday’s information.',
  },
];

export interface Outcome {
  title: string;
  before: string;
  after: string;
  modules: string[];
}

/** Operational outcomes — described qualitatively; no invented measurements. */
export const outcomes: Outcome[] = [
  {
    title: 'Less manual work',
    before: 'Indents, packing lists, invoice entry and daily reports prepared by hand.',
    after: 'Scheduled and rule-based automation prepares them; people review and approve.',
    modules: ['purchase', 'dispatch', 'billing-gst-tally'],
  },
  {
    title: 'Clearer material visibility',
    before: 'Stock figures nobody trusts and shortages discovered at the point of use.',
    after: 'A complete stock ledger, reservations for open orders and alerts at reorder levels.',
    modules: ['inventory', 'planning-mrp'],
  },
  {
    title: 'Better production coordination',
    before: 'Status gathered by walking the floor and argued about in meetings.',
    after: 'Work orders visible stage by stage, with the daily production meeting run from the same board.',
    modules: ['shop-floor', 'dashboards'],
  },
  {
    title: 'Faster approvals',
    before: 'Documents waiting on desks while approvers are away.',
    after: 'Multi-level approvals routed with email notifications and decided from any device.',
    modules: ['purchase', 'mobile'],
  },
  {
    title: 'Improved traceability',
    before: 'Defects set aside without records; drawings released by email.',
    after: 'Automatic NCRs, tracked rework, batch tracking and revision-controlled engineering.',
    modules: ['quality', 'design-engineering', 'shop-floor'],
  },
  {
    title: 'Connected departments',
    before: 'Each department re-keys the order into its own spreadsheet.',
    after: 'One order record carries through planning, purchase, production, dispatch and billing.',
    modules: ['orders-sales', 'planning-mrp'],
  },
  {
    title: 'Centralised business information',
    before: 'Customer, supplier and item data scattered across files and inboxes.',
    after: 'One master record for each customer, supplier, dealer, item and employee.',
    modules: ['crm-leads', 'supplier-management', 'hr-attendance'],
  },
];
