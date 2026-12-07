/**
 * Key automation differentiators. Each is described by how it works (kind), what it replaces, and the
 * steps involved. Steps are labelled by actor so the split between system and people is explicit.
 */
import type { AutomationKind } from './automationKinds';

export type Actor = 'system' | 'person' | 'external';

export interface FlowStep {
  label: string;
  detail: string;
  actor: Actor;
  kind?: AutomationKind;
}

export interface Automation {
  id: string;
  title: string;
  shortTitle: string;
  kinds: AutomationKind[];
  trigger: string;
  modules: string[];
  traditional: string;
  withCanares: string;
  value: string;
  steps: FlowStep[];
}

export const automations: Automation[] = [
  {
    id: 'hourly-procurement',
    title: 'Hourly automatic procurement',
    shortTitle: 'Procurement',
    kinds: ['scheduled', 'rule', 'approval'],
    trigger: 'Every hour',
    modules: ['purchase', 'inventory', 'planning-mrp', 'supplier-management'],
    traditional:
      'Someone checks stock against orders, notices a shortage, writes an indent, walks it to an approver, prepares a purchase order and phones the supplier to confirm — often days after the requirement first appeared.',
    withCanares:
      'Every hour, CANARES Factoryx checks requirements against available stock, raises indents for shortages and moves them into purchase approval. Approved orders go to the supplier, who confirms by link or WhatsApp.',
    value: 'Shortages turn into purchase action within the hour, and buyers spend their time on suppliers rather than paperwork.',
    steps: [
      { label: 'Purchase requirement', detail: 'Demand from open sales orders and work orders is collected.', actor: 'system', kind: 'scheduled' },
      { label: 'Stock verification', detail: 'Requirements are netted against stock on hand, reservations and open requisitions.', actor: 'system', kind: 'rule' },
      { label: 'Automatic indent', detail: 'A material indent is raised for each shortage.', actor: 'system', kind: 'rule' },
      { label: 'Approval', detail: 'The indent is routed to the approver, who is notified by email.', actor: 'person', kind: 'approval' },
      { label: 'Purchase order', detail: 'The approved requirement becomes a purchase order to the selected supplier.', actor: 'system', kind: 'rule' },
      { label: 'Supplier confirmation', detail: 'The supplier confirms the order from a link or WhatsApp message.', actor: 'external', kind: 'rule' },
      { label: 'Material receipt', detail: 'Material is received through GIN and GRN and booked into stock.', actor: 'person' },
    ],
  },
  {
    id: 'work-orders',
    title: 'Automatic work order generation',
    shortTitle: 'Work orders',
    kinds: ['rule', 'approval'],
    trigger: 'When planning runs against open orders',
    modules: ['planning-mrp', 'shop-floor', 'design-engineering'],
    traditional:
      'Planners read sales orders, look up BOMs and drawings, and type each work order by hand — re-entering information that already exists elsewhere in the business.',
    withCanares:
      'Work orders are generated from the plan using the approved BOM and routing, then held for production approval before release to the shop floor.',
    value: 'Planners spend their time on priorities and exceptions, and every work order carries the approved BOM.',
    steps: [
      { label: 'Confirmed sales order', detail: 'A confirmed order creates demand for finished goods.', actor: 'person' },
      { label: 'MRP run', detail: 'The BOM is exploded into component requirements and checked against stock.', actor: 'system', kind: 'rule' },
      { label: 'Work order generated', detail: 'A work order is created with BOM, routing and quantities.', actor: 'system', kind: 'rule' },
      { label: 'Production approval', detail: 'Production management reviews and approves release.', actor: 'person', kind: 'approval' },
      { label: 'Released to shop floor', detail: 'The work order appears on the production board at its first stage.', actor: 'system', kind: 'rule' },
    ],
  },
  {
    id: 'sales-order-flow',
    title: 'Automatic sales order workflows',
    shortTitle: 'Sales orders',
    kinds: ['rule', 'approval'],
    trigger: 'When a sales order changes stage',
    modules: ['orders-sales', 'planning-mrp', 'dispatch', 'billing-gst-tally'],
    traditional:
      'A confirmed order is announced by email or a meeting, and each department re-keys what it needs — production, purchase, dispatch and accounts all keep their own copy.',
    withCanares:
      'The sales order moves through defined stages — draft, confirmed, in production, dispatched — and each stage hands the next department the information it needs.',
    value: 'One order record drives the whole factory, so departments stop working from different versions of the truth.',
    steps: [
      { label: 'Quotation won', detail: 'A won quotation converts into a sales order with customer, part, quantity and price.', actor: 'person' },
      { label: 'Order confirmed', detail: 'The customer PO is captured and the order is confirmed.', actor: 'person', kind: 'approval' },
      { label: 'Downstream work started', detail: 'Material requirements and work orders are initiated from the order.', actor: 'system', kind: 'rule' },
      { label: 'In production', detail: 'Order status follows its work orders on the shop floor.', actor: 'system', kind: 'rule' },
      { label: 'Dispatched & invoiced', detail: 'Packing, dispatch and invoicing draw on the same order record.', actor: 'system', kind: 'rule' },
    ],
  },
  {
    id: 'ncr-rework',
    title: 'Automatic NCR generation and rework',
    shortTitle: 'NCR & rework',
    kinds: ['rule'],
    trigger: 'When an inspection fails',
    modules: ['quality', 'shop-floor', 'supplier-management'],
    traditional:
      'A rejected part is set aside. Whether an NCR gets written depends on how busy the inspector is, and rework is coordinated by word of mouth.',
    withCanares:
      'A failed inspection at any quality gate raises a non-conformance report automatically and routes the work into rework, where it is tracked until it passes.',
    value: 'Every defect produces a record, an owner and a next step — the foundation of real corrective action.',
    steps: [
      { label: 'Inspection', detail: 'Incoming, in-process or pre-dispatch inspection is recorded.', actor: 'person' },
      { label: 'Failure detected', detail: 'Rejected quantity is worked out from inspected and accepted quantities.', actor: 'system', kind: 'rule' },
      { label: 'NCR raised', detail: 'A non-conformance report is created automatically.', actor: 'system', kind: 'rule' },
      { label: 'Rework routed', detail: 'The work is routed into rework and tracked.', actor: 'system', kind: 'rule' },
      { label: 'Re-inspection', detail: 'Reworked items return to the quality gate.', actor: 'person' },
    ],
  },
  {
    id: 'packing-slips',
    title: 'Daily automatic packing slips',
    shortTitle: 'Packing slips',
    kinds: ['scheduled'],
    trigger: 'Every day',
    modules: ['dispatch', 'orders-sales', 'inventory'],
    traditional:
      'The dispatch team spends the first hours of each day working out what is ready and writing packing lists by hand.',
    withCanares:
      'Packing slips are generated every day for orders that are ready to ship, so dispatch begins with the paperwork prepared.',
    value: 'Dispatch time goes into packing and loading rather than preparing documents.',
    steps: [
      { label: 'Daily run', detail: 'The scheduled job runs each day.', actor: 'system', kind: 'scheduled' },
      { label: 'Ready orders identified', detail: 'Orders with finished, inspected goods are selected.', actor: 'system', kind: 'rule' },
      { label: 'Packing slips created', detail: 'A packing slip is generated for each ready order.', actor: 'system', kind: 'scheduled' },
      { label: 'Dispatch permission', detail: 'Dispatch is authorised before goods leave.', actor: 'person', kind: 'approval' },
      { label: 'Customer notified', detail: 'A dispatch email is sent to the customer.', actor: 'system', kind: 'rule' },
    ],
  },
  {
    id: 'tally-sync',
    title: 'Automatic invoice posting and Tally synchronisation',
    shortTitle: 'Tally sync',
    kinds: ['rule'],
    trigger: 'When an invoice is created',
    modules: ['billing-gst-tally', 'dispatch', 'orders-sales'],
    traditional:
      'Invoices raised in one system are re-typed into Tally by the accounts team, line by line, with every re-entry a chance for error.',
    withCanares:
      'Tax invoices — with GST e-invoice IRN and QR code — are posted to Tally automatically, and the two-way synchronisation keeps both systems in step.',
    value: 'Accounts stops re-keying, and the books match operations.',
    steps: [
      { label: 'Dispatch completed', detail: 'Goods are dispatched against the order.', actor: 'person' },
      { label: 'Tax invoice', detail: 'GST is calculated and the invoice is created.', actor: 'system', kind: 'rule' },
      { label: 'e-Invoice', detail: 'IRN and QR code are attached to the invoice.', actor: 'system', kind: 'rule' },
      { label: 'Posted to Tally', detail: 'The invoice is posted to Tally automatically.', actor: 'system', kind: 'rule' },
      { label: 'Payment tracked', detail: 'Payment status follows the invoice from issued to paid.', actor: 'system' },
    ],
  },
  {
    id: 'lead-assignment',
    title: 'Automatic lead assignment',
    shortTitle: 'Lead assignment',
    kinds: ['rule'],
    trigger: 'When a new lead arrives',
    modules: ['crm-leads', 'tasks-collaboration', 'orders-sales'],
    traditional:
      'Enquiries land in a shared inbox or a marketplace account and wait until someone notices them and decides who should respond.',
    withCanares:
      'Enquiries — including those from IndiaMART — enter the lead pipeline and are assigned to sales staff automatically, with follow-ups scheduled as tasks.',
    value: 'No enquiry waits for someone to notice it.',
    steps: [
      { label: 'Enquiry received', detail: 'A lead arrives from IndiaMART or another source.', actor: 'external' },
      { label: 'Lead created', detail: 'The enquiry enters the pipeline with its source recorded.', actor: 'system', kind: 'rule' },
      { label: 'Assigned', detail: 'The lead is assigned to a salesperson automatically.', actor: 'system', kind: 'rule' },
      { label: 'Follow-up task', detail: 'A follow-up is scheduled for the owner.', actor: 'system', kind: 'rule' },
      { label: 'Quotation', detail: 'The salesperson prepares and sends a quotation.', actor: 'person' },
    ],
  },
  {
    id: 'daily-alerts',
    title: 'Daily business and production alerts',
    shortTitle: 'Daily alerts',
    kinds: ['scheduled'],
    trigger: 'Every day',
    modules: ['dashboards', 'inventory', 'orders-sales'],
    traditional:
      'Managers find out about late orders, low stock and stalled work when someone raises it — usually after it has become a problem.',
    withCanares:
      'Scheduled daily alerts bring exceptions to the people responsible, so the day starts with what needs attention.',
    value: 'Problems are surfaced on a schedule, not discovered by accident.',
    steps: [
      { label: 'Daily run', detail: 'Scheduled checks run each day.', actor: 'system', kind: 'scheduled' },
      { label: 'Exceptions found', detail: 'Delivery, stock and production exceptions are identified.', actor: 'system', kind: 'rule' },
      { label: 'Alerts sent', detail: 'The right people are notified.', actor: 'system', kind: 'scheduled' },
      { label: 'Action taken', detail: 'Owners act on what needs attention.', actor: 'person' },
    ],
  },
  {
    id: 'approvals',
    title: 'Multi-level approval workflows with email notifications',
    shortTitle: 'Approvals',
    kinds: ['approval'],
    trigger: 'When a document needs sign-off',
    modules: ['purchase', 'design-engineering', 'hr-attendance', 'dispatch'],
    traditional:
      'Documents wait on desks for signatures. Nobody knows who is holding them, and urgent items are chased by phone.',
    withCanares:
      'Documents are routed through the approval levels you define. Each approver is notified by email and the decision is recorded.',
    value: 'Approvals move as fast as the approvers do, with a record of every decision.',
    steps: [
      { label: 'Request submitted', detail: 'A purchase order, design change, leave request or dispatch is submitted.', actor: 'person' },
      { label: 'Level 1 notified', detail: 'The first approver receives an email notification.', actor: 'system', kind: 'rule' },
      { label: 'Level 1 decision', detail: 'Approve or send back.', actor: 'person', kind: 'approval' },
      { label: 'Level 2 decision', detail: 'Higher-value or sensitive items go to the next level.', actor: 'person', kind: 'approval' },
      { label: 'Released', detail: 'The approved document moves to its next stage.', actor: 'system', kind: 'rule' },
    ],
  },
  {
    id: 'supplier-confirmation',
    title: 'Supplier confirmation through WhatsApp and links',
    shortTitle: 'Supplier confirmation',
    kinds: ['rule'],
    trigger: 'When a purchase order is sent',
    modules: ['purchase', 'supplier-management'],
    traditional:
      'Buyers phone suppliers repeatedly to find out whether an order has been accepted and when it will arrive.',
    withCanares:
      'The supplier receives the order with a confirmation link or WhatsApp message and confirms it directly; the confirmation is recorded on the purchase order.',
    value: 'Confirmation arrives in the system, not in a buyer’s call log.',
    steps: [
      { label: 'PO approved', detail: 'The purchase order clears approval.', actor: 'person', kind: 'approval' },
      { label: 'Sent to supplier', detail: 'The supplier receives a link or WhatsApp message.', actor: 'system', kind: 'rule' },
      { label: 'Supplier confirms', detail: 'The supplier confirms without needing an account.', actor: 'external' },
      { label: 'PO updated', detail: 'The confirmation is recorded and the order moves to follow-up.', actor: 'system', kind: 'rule' },
    ],
  },
  {
    id: 'engineering-to-production',
    title: 'Integrated engineering, BOM and production workflows',
    shortTitle: 'Design to production',
    kinds: ['approval', 'rule'],
    trigger: 'When a design or change is approved',
    modules: ['design-engineering', 'planning-mrp', 'shop-floor'],
    traditional:
      'Engineering releases a drawing by email, planning updates a spreadsheet BOM, and the shop floor sometimes builds from an old print.',
    withCanares:
      'Design requests, BOMs and ECR/ECNs are approved electronically, and released designs are published to production, so planning and the shop floor always use the approved revision.',
    value: 'What engineering approved is exactly what production builds.',
    steps: [
      { label: 'Design request', detail: 'A new design or change is requested.', actor: 'person' },
      { label: 'BOM & drawing', detail: 'Engineering prepares the controlled item, drawing and BOM.', actor: 'person' },
      { label: 'Electronic approval', detail: 'Reviewers approve in the system.', actor: 'person', kind: 'approval' },
      { label: 'Published to production', detail: 'The released revision becomes available to planning.', actor: 'system', kind: 'rule' },
      { label: 'Used in work orders', detail: 'New work orders use the approved BOM.', actor: 'system', kind: 'rule' },
    ],
  },
  {
    id: 'ceo-visibility',
    title: 'CEO-level factory visibility',
    shortTitle: 'CEO visibility',
    kinds: ['scheduled', 'rule'],
    trigger: 'Continuously, from the work recorded in every module',
    modules: ['dashboards', 'orders-sales', 'shop-floor', 'dispatch'],
    traditional:
      'The managing director pieces the factory together from phone calls, WhatsApp groups and spreadsheets sent by each department.',
    withCanares:
      'The CEO dashboard, on-time delivery board and daily department reports draw on the work recorded across every module, so leadership sees the factory as it is.',
    value: 'Decisions are made from one shared picture of the business.',
    steps: [
      { label: 'Work recorded', detail: 'Each department records its work in its module.', actor: 'person' },
      { label: 'Consolidated', detail: 'Orders, production, purchase and dispatch roll up.', actor: 'system', kind: 'rule' },
      { label: 'Daily reports', detail: 'Department reports are prepared each day.', actor: 'system', kind: 'scheduled' },
      { label: 'Leadership review', detail: 'Leaders review the dashboard and act.', actor: 'person' },
    ],
  },
];

export const automationById = (id: string) => automations.find((a) => a.id === id);
