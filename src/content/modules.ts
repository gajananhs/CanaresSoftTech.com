/**
 * The 18 CANARES Factoryx modules.
 *
 * Source of truth: the capability list supplied by the CANARES product team (18 modules, 109 features),
 * supplemented by behaviour shown in the "Canares ERP App Demo" product walkthrough.
 * The features listed here are the named capabilities; the full product contains 109 features.
 * Do not add capabilities here unless they are confirmed by the product team.
 */
import type { LucideIcon } from 'lucide-react';
import {
  LayoutDashboard,
  PenTool,
  CalendarClock,
  Factory,
  ClipboardCheck,
  Warehouse,
  ShoppingCart,
  Handshake,
  Store,
  Target,
  FileText,
  Truck,
  Receipt,
  Users,
  MessageSquare,
  MapPin,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import type { AutomationKind } from './automationKinds';

export type ModuleCategoryId =
  | 'visibility'
  | 'engineering-planning'
  | 'production-quality'
  | 'supply-chain'
  | 'sales-customers'
  | 'finance'
  | 'people'
  | 'platform';

export interface ModuleCategory {
  id: ModuleCategoryId;
  name: string;
  summary: string;
}

export const moduleCategories: ModuleCategory[] = [
  { id: 'visibility', name: 'Visibility & Control', summary: 'Leadership dashboards and daily reporting across every department.' },
  { id: 'engineering-planning', name: 'Engineering & Planning', summary: 'Controlled designs, BOMs, MRP and work orders.' },
  { id: 'production-quality', name: 'Production & Quality', summary: 'Stage-wise production with quality gates at every handover.' },
  { id: 'supply-chain', name: 'Supply Chain', summary: 'Inventory, procurement, suppliers and dispatch in one flow.' },
  { id: 'sales-customers', name: 'Sales & Customers', summary: 'Leads, orders, dealers and field sales.' },
  { id: 'finance', name: 'Finance & Compliance', summary: 'GST invoicing, e-invoicing and Tally synchronisation.' },
  { id: 'people', name: 'People & Collaboration', summary: 'HR, attendance, payroll, tasks and team communication.' },
  { id: 'platform', name: 'Platform', summary: 'Access control, administration and mobile access.' },
];

export interface ModuleFeature {
  name: string;
  detail: string;
}

export interface ModuleAutomation {
  label: string;
  kind: AutomationKind;
}

export type Tone = 'ok' | 'warn' | 'alert' | 'info' | 'neutral';

export interface ModuleScreen {
  title: string;
  chips: { label: string; count: number; tone?: Tone }[];
  columns: string[];
  rows: string[][];
  /** Index of the column rendered as a status pill. */
  statusColumn?: number;
}

export interface ErpModule {
  slug: string;
  number: string;
  name: string;
  shortName: string;
  category: ModuleCategoryId;
  icon: LucideIcon;
  tagline: string;
  description: string;
  metaDescription: string;
  features: ModuleFeature[];
  benefits: string[];
  automations: ModuleAutomation[];
  related: string[];
  screen: ModuleScreen;
}

export const modules: ErpModule[] = [
  {
    slug: 'dashboards',
    number: '01',
    name: 'Dashboards',
    shortName: 'Dashboards',
    category: 'visibility',
    icon: LayoutDashboard,
    tagline: 'The whole factory on one screen, for the people who run it.',
    description:
      'Dashboards bring together the information every manager chases: what was produced, which orders are at risk of missing their date, and how each department reported its day. Leaders stop collecting status updates and start acting on them.',
    metaDescription:
      'CANARES Factoryx Dashboards: CEO dashboard, on-time delivery board, daily production meeting view and daily department reports for factory-wide visibility.',
    features: [
      { name: 'CEO dashboard', detail: 'A consolidated view of orders, production, procurement and dispatch for the managing director and leadership team.' },
      { name: 'On-time delivery board', detail: 'Every open order against its promised date, so slippage is visible while there is still time to recover.' },
      { name: 'Daily production meeting', detail: 'A structured view for the morning production review: what was planned, what was made and what is blocked.' },
      { name: 'Daily department reports', detail: "Each department's daily report in one place, with activity counts drawn from the work recorded in each module." },
    ],
    benefits: [
      'Leadership sees the factory without waiting for a meeting or a spreadsheet.',
      'Delivery risk shows up early, while it can still be managed.',
      'Morning production meetings start from the same facts for everyone.',
    ],
    automations: [{ label: 'Daily business and production alerts', kind: 'scheduled' }],
    related: ['orders-sales', 'shop-floor', 'planning-mrp', 'dispatch'],
    screen: {
      title: 'On-time delivery board',
      chips: [
        { label: 'On track', count: 42, tone: 'ok' },
        { label: 'At risk', count: 6, tone: 'warn' },
        { label: 'Late', count: 2, tone: 'alert' },
      ],
      columns: ['Order', 'Customer', 'Promised', 'Status'],
      rows: [
        ['SO-1184', 'Customer C', '12 Dec', 'On track'],
        ['SO-1179', 'Customer K', '10 Dec', 'At risk'],
        ['SO-1172', 'Customer A', '08 Dec', 'Late'],
        ['SO-1190', 'Customer M', '18 Dec', 'On track'],
      ],
      statusColumn: 3,
    },
  },
  {
    slug: 'design-engineering',
    number: '02',
    name: 'Design & Engineering',
    shortName: 'Engineering',
    category: 'engineering-planning',
    icon: PenTool,
    tagline: 'Controlled drawings and BOMs that flow straight into production.',
    description:
      'Many production errors begin in engineering: an outdated drawing, an unapproved BOM change, a product released before it is ready. CANARES Factoryx puts design requests, controlled items, BOMs and engineering changes under formal approval, then publishes released designs to production.',
    metaDescription:
      'CANARES Factoryx Design & Engineering: design requests, controlled items and drawings, bill of materials, electronic approvals, ECR/ECN, NPD projects and publish to production.',
    features: [
      { name: 'Design requests', detail: 'Capture requests for new or modified designs and track each one to completion.' },
      { name: 'Controlled items and drawings', detail: 'Items and drawings are revision-controlled, so the shop floor works from the current, approved version.' },
      { name: 'Bill of Materials', detail: 'Multi-level BOMs with sub-assemblies, maintained by engineering and used directly by planning.' },
      { name: 'Electronic approvals', detail: 'Designs and changes are reviewed and approved in the system, with the approver on record.' },
      { name: 'ECR/ECN management', detail: 'Engineering change requests and notices go through review and approval before any change reaches production.' },
      { name: 'New Product Development projects', detail: 'Run new product development as tracked projects, from concept through release.' },
      { name: 'Publish to production', detail: 'Released designs are published to production in a controlled step, so planning picks up the approved BOM.' },
    ],
    benefits: [
      'Production builds to the approved revision, not the one someone printed last month.',
      'Every engineering change has a requester, a reviewer and an approval on record.',
      'New products reach the shop floor through a defined release, not an email thread.',
    ],
    automations: [
      { label: 'Electronic approval routing for designs and ECNs', kind: 'approval' },
      { label: 'Approved BOM published to production planning', kind: 'rule' },
    ],
    related: ['planning-mrp', 'shop-floor', 'quality', 'security-administration'],
    screen: {
      title: 'Engineering change notices',
      chips: [
        { label: 'In review', count: 3, tone: 'warn' },
        { label: 'Approved', count: 11, tone: 'ok' },
        { label: 'Published', count: 27, tone: 'info' },
      ],
      columns: ['ECN', 'Item', 'Revision', 'Status'],
      rows: [
        ['ECN-0214', 'Control panel CP-40', 'Rev C → D', 'In review'],
        ['ECN-0211', 'Busbar assembly BA-12', 'Rev B → C', 'Approved'],
        ['ECN-0207', 'Enclosure EN-600', 'Rev A → B', 'Published'],
        ['ECN-0203', 'Harness WH-18', 'Rev D → E', 'Published'],
      ],
      statusColumn: 3,
    },
  },
  {
    slug: 'planning-mrp',
    number: '03',
    name: 'Planning & MRP',
    shortName: 'Planning',
    category: 'engineering-planning',
    icon: CalendarClock,
    tagline: 'Turn open orders into material plans and work orders.',
    description:
      'Planning connects what customers have ordered with what the factory must buy and build. CANARES Factoryx explodes BOMs against open demand, nets off stock and open requisitions, checks capacity and generates work orders for production approval.',
    metaDescription:
      'CANARES Factoryx Planning & MRP: item master and BOM, production routing, MRP execution, capacity planning, automatic work orders and production approval.',
    features: [
      { name: 'Item master and BOM', detail: 'One item master for finished goods, sub-assemblies, raw materials and trading items, with unit, HSN, GST, cost, price, lead time and reorder level.' },
      { name: 'Production routing', detail: 'Define the sequence of operations each product follows through the shop.' },
      { name: 'MRP execution', detail: 'Explode the BOM of every open sales order into component requirements, net of stock on hand and quantities already requisitioned.' },
      { name: 'Capacity planning', detail: 'Check planned work against available capacity before committing dates.' },
      { name: 'Automatic work orders', detail: 'Work orders are generated from the plan instead of being typed up by hand.' },
      { name: 'Production approval', detail: 'Generated work orders are reviewed and approved before release to the shop floor.' },
    ],
    benefits: [
      'Shortages are identified from demand, not discovered at the stores counter.',
      'Planners spend their time on exceptions rather than transcription.',
      'Nothing is released to production without approval.',
    ],
    automations: [
      { label: 'MRP run raises a requisition for each shortage', kind: 'rule' },
      { label: 'Automatic work order generation', kind: 'rule' },
      { label: 'Production approval before release', kind: 'approval' },
    ],
    related: ['design-engineering', 'purchase', 'inventory', 'shop-floor'],
    screen: {
      title: 'MRP run — component requirements',
      chips: [
        { label: 'Short', count: 4, tone: 'alert' },
        { label: 'Low', count: 7, tone: 'warn' },
        { label: 'Covered', count: 63, tone: 'ok' },
      ],
      columns: ['Item', 'Required', 'Available', 'Result'],
      rows: [
        ['MCB-32A', '240', '96', 'Short'],
        ['CT-200/5', '60', '58', 'Short'],
        ['LUG-25SQ', '1,200', '1,450', 'Covered'],
        ['DIN-RAIL-1M', '180', '210', 'Low'],
      ],
      statusColumn: 3,
    },
  },
  {
    slug: 'shop-floor',
    number: '04',
    name: 'Shop Floor',
    shortName: 'Shop Floor',
    category: 'production-quality',
    icon: Factory,
    tagline: 'Every work order, at every stage, visible to everyone who needs it.',
    description:
      'Shop Floor tracks work orders as they move through each production stage, from material issue to completion. Batches stay traceable, assembly issues are recorded against the job, subcontracted work is tracked out and back, and stock is held store by store.',
    metaDescription:
      'CANARES Factoryx Shop Floor: stage-wise production flow, batch tracking, assembly issue, job work and subcontracting, and store-wise stock.',
    features: [
      { name: 'Stage-wise production flow', detail: 'Work orders move across defined stages on a production board, so progress is visible at a glance.' },
      { name: 'Batch tracking', detail: 'Production batches are tracked through the process for traceability.' },
      { name: 'Assembly issue', detail: 'Issue components to assembly against the work order, with stock updated as material moves.' },
      { name: 'Job work and subcontracting', detail: 'Track material sent to job workers and subcontractors, and what comes back.' },
      { name: 'Store-wise stock', detail: 'Hold and view stock by store or location across the plant.' },
    ],
    benefits: [
      'Production status no longer depends on walking the floor.',
      'Material issued to a job is accounted for, including at subcontractors.',
      'Batches can be traced when a quality question comes up later.',
    ],
    automations: [{ label: 'Finished work order books output and issues BOM components', kind: 'rule' }],
    related: ['planning-mrp', 'quality', 'inventory', 'dashboards'],
    screen: {
      title: 'Production flow',
      chips: [
        { label: 'Material', count: 5, tone: 'neutral' },
        { label: 'Assembly', count: 8, tone: 'info' },
        { label: 'Testing', count: 3, tone: 'warn' },
        { label: 'Finished', count: 12, tone: 'ok' },
      ],
      columns: ['Work order', 'Product', 'Qty', 'Stage'],
      rows: [
        ['WO-3321', 'Control panel CP-40', '4', 'Assembly'],
        ['WO-3318', 'Distribution board DB-12', '10', 'Testing'],
        ['WO-3316', 'Enclosure EN-600', '6', 'Finished'],
        ['WO-3325', 'Harness WH-18', '40', 'Material'],
      ],
      statusColumn: 3,
    },
  },
  {
    slug: 'quality',
    number: '05',
    name: 'Quality Management',
    shortName: 'Quality',
    category: 'production-quality',
    icon: ClipboardCheck,
    tagline: 'Quality gates built into the flow, not bolted on after it.',
    description:
      'Quality Management places inspection wherever material changes hands: incoming, in-process and before dispatch. A failed inspection automatically raises a non-conformance report and routes the work into rework, while calibration and customer complaints are managed in the same system.',
    metaDescription:
      'CANARES Factoryx Quality Management: quality control gates, automatic NCR generation, rework, incoming inspection with SPC, calibration, customer complaints and pre-dispatch inspection.',
    features: [
      { name: 'Quality control gates', detail: 'Inspection checkpoints in the production flow that work must pass before it moves on.' },
      { name: 'Automatic NCR generation', detail: 'A failed inspection raises a non-conformance report automatically, so no defect goes unrecorded.' },
      { name: 'Rework management', detail: 'Rejected work is routed into rework and tracked until it passes.' },
      { name: 'Incoming inspection with SPC', detail: 'Inspect incoming material and apply statistical process control to the results.' },
      { name: 'Calibration management', detail: 'Keep instruments and gauges on a calibration schedule, with a record of each calibration.' },
      { name: 'Customer complaints', detail: 'Log complaints, investigate causes and track corrective action.' },
      { name: 'Pre-dispatch inspection', detail: 'Final inspection before goods leave the plant.' },
    ],
    benefits: [
      'Every rejection produces a record, an owner and a next step.',
      'Supplier quality problems are caught at the gate, not on the line.',
      'Customer complaints can be traced back to production and inspection records.',
    ],
    automations: [
      { label: 'Automatic NCR on a failed inspection', kind: 'rule' },
      { label: 'Rejected work routed into rework', kind: 'rule' },
    ],
    related: ['shop-floor', 'purchase', 'supplier-management', 'dispatch'],
    screen: {
      title: 'Inspections',
      chips: [
        { label: 'Pending', count: 6, tone: 'neutral' },
        { label: 'Passed', count: 31, tone: 'ok' },
        { label: 'Rework', count: 3, tone: 'warn' },
        { label: 'Rejected', count: 1, tone: 'alert' },
      ],
      columns: ['Inspection', 'Type', 'Accepted', 'Status'],
      rows: [
        ['QC-5521', 'Incoming', '480 / 500', 'Rework'],
        ['QC-5518', 'In-process', '10 / 10', 'Passed'],
        ['QC-5516', 'Final', '6 / 6', 'Passed'],
        ['QC-5512', 'Incoming', '0 / 120', 'Rejected'],
      ],
      statusColumn: 3,
    },
  },
  {
    slug: 'inventory',
    number: '06',
    name: 'Inventory Management',
    shortName: 'Inventory',
    category: 'supply-chain',
    icon: Warehouse,
    tagline: 'Stock you can trust, with shortages flagged before they stop production.',
    description:
      'Inventory keeps a complete ledger of every receipt, issue, transfer and adjustment. Stock is reserved for open orders, minimum levels trigger alerts, and shortages can raise material indents automatically.',
    metaDescription:
      'CANARES Factoryx Inventory Management: stock ledger, stock transfers, inventory reservations, minimum-stock alerts and automatic material indents.',
    features: [
      { name: 'Stock ledger', detail: 'Every movement logged with date, location and reference document. Receipts, finished work orders and dispatches post their own entries.' },
      { name: 'Stock transfers', detail: 'Move stock between stores and locations with a record of each transfer.' },
      { name: 'Inventory reservations', detail: 'Reserve stock against open sales orders, so available quantity reflects real commitments.' },
      { name: 'Minimum-stock alerts', detail: 'Items at or below their reorder level are flagged automatically.' },
      { name: 'Automatic material indents', detail: 'Shortages can raise material indents without anyone preparing them by hand.' },
    ],
    benefits: [
      'Available stock means stock that is genuinely free to use.',
      'Stores staff stop maintaining a second ledger in a spreadsheet.',
      'Replenishment starts when stock runs low, not when it runs out.',
    ],
    automations: [
      { label: 'Minimum-stock alerts', kind: 'rule' },
      { label: 'Automatic material indents', kind: 'rule' },
    ],
    related: ['purchase', 'planning-mrp', 'shop-floor', 'dispatch'],
    screen: {
      title: 'Stock availability',
      chips: [
        { label: 'Short', count: 3, tone: 'alert' },
        { label: 'Low', count: 9, tone: 'warn' },
        { label: 'OK', count: 412, tone: 'ok' },
      ],
      columns: ['Item', 'On hand', 'Reserved', 'Level'],
      rows: [
        ['MCB-32A', '96', '72', 'Low'],
        ['CABLE-4SQ-BLK', '1,850 m', '600 m', 'OK'],
        ['CT-200/5', '6', '6', 'Short'],
        ['GLAND-PG16', '940', '120', 'OK'],
      ],
      statusColumn: 3,
    },
  },
  {
    slug: 'purchase',
    number: '07',
    name: 'Purchase Management',
    shortName: 'Purchase',
    category: 'supply-chain',
    icon: ShoppingCart,
    tagline: 'Procurement that runs every hour, with people approving what matters.',
    description:
      'Purchase Management takes requirements through to receipt. An hourly automatic procurement run identifies shortages and initiates purchase workflows; approved orders go to suppliers, who confirm by link or WhatsApp; material arrives through GIN and GRN.',
    metaDescription:
      'CANARES Factoryx Purchase Management: purchase requests and orders, PO import, hourly automatic procurement, supplier confirmation via links and WhatsApp, GIN and GRN.',
    features: [
      { name: 'Purchase requests and orders', detail: 'Raise purchase requests, compare quotes and convert them into purchase orders with totals calculated.' },
      { name: 'Purchase order import', detail: 'Import purchase orders instead of re-keying them.' },
      { name: 'Hourly automatic procurement', detail: 'A scheduled run every hour checks requirements and initiates procurement for shortages.' },
      { name: 'Supplier confirmation through links and WhatsApp', detail: 'Suppliers confirm orders from a link or a WhatsApp message, and the confirmation is recorded against the PO.' },
      { name: 'GIN and GRN', detail: 'Record material arriving at the gate and receive it into stores against the purchase order.' },
    ],
    benefits: [
      'Shortages become purchase workflows within the hour.',
      'Buyers spend less time chasing confirmations by phone.',
      'Received material is checked and booked into stock in one flow.',
    ],
    automations: [
      { label: 'Hourly automatic procurement run', kind: 'scheduled' },
      { label: 'Purchase order approval', kind: 'approval' },
      { label: 'Supplier confirmation by link or WhatsApp', kind: 'rule' },
    ],
    related: ['supplier-management', 'inventory', 'planning-mrp', 'quality'],
    screen: {
      title: 'Purchase orders',
      chips: [
        { label: 'Approval', count: 4, tone: 'warn' },
        { label: 'Sent', count: 9, tone: 'info' },
        { label: 'Confirmed', count: 14, tone: 'ok' },
        { label: 'Follow-up', count: 2, tone: 'alert' },
      ],
      columns: ['PO', 'Supplier', 'Value', 'Stage'],
      rows: [
        ['PO-2418', 'Supplier A', '₹ 1,84,200', 'Confirmed'],
        ['PO-2421', 'Supplier F', '₹ 62,750', 'Sent'],
        ['PO-2423', 'Supplier B', '₹ 3,32,760', 'Approval'],
        ['PO-2409', 'Supplier D', '₹ 48,900', 'Follow-up'],
      ],
      statusColumn: 3,
    },
  },
  {
    slug: 'supplier-management',
    number: '08',
    name: 'Supplier Management',
    shortName: 'Suppliers',
    category: 'supply-chain',
    icon: Handshake,
    tagline: 'Approved suppliers, comparable quotes and performance on record.',
    description:
      'Supplier Management maintains the approved supplier base and the evidence behind buying decisions: requests for quotation, side-by-side comparison, preferred suppliers and performance reports, with alerts when something needs attention.',
    metaDescription:
      'CANARES Factoryx Supplier Management: supplier master, approvals, preferred suppliers, RFQ management, quotation comparison, supplier performance reports and alerts.',
    features: [
      { name: 'Supplier master', detail: 'One record per supplier, with contacts, terms and status.' },
      { name: 'Supplier approvals', detail: 'New suppliers are approved before they can be used.' },
      { name: 'Preferred suppliers', detail: 'Mark preferred suppliers so buying decisions stay consistent.' },
      { name: 'RFQ management', detail: 'Issue requests for quotation and collect the responses in one place.' },
      { name: 'Quotation comparison', detail: 'Compare quotes side by side, with the chosen vendor and negotiation notes recorded.' },
      { name: 'Supplier performance reports', detail: 'Review how suppliers perform on the orders you place with them.' },
      { name: 'Alerts', detail: 'Notifications when supplier activity needs attention.' },
    ],
    benefits: [
      'Purchasing decisions are documented, comparable and defensible.',
      'Only approved suppliers receive orders.',
      'Supplier reviews are grounded in records, not recollection.',
    ],
    automations: [
      { label: 'Supplier approval before first use', kind: 'approval' },
      { label: 'Supplier alerts', kind: 'rule' },
    ],
    related: ['purchase', 'quality', 'inventory'],
    screen: {
      title: 'Quotation comparison · RFQ-0381',
      chips: [
        { label: 'Quotes', count: 3, tone: 'neutral' },
        { label: 'Preferred', count: 1, tone: 'ok' },
      ],
      columns: ['Supplier', 'Unit rate', 'Lead time', 'Decision'],
      rows: [
        ['Supplier A', '₹ 412', '7 days', 'Chosen'],
        ['Supplier F', '₹ 398', '21 days', 'Not chosen'],
        ['Supplier B', '₹ 430', '5 days', 'Not chosen'],
      ],
      statusColumn: 3,
    },
  },
  {
    slug: 'dealer-management',
    number: '09',
    name: 'Dealer Management',
    shortName: 'Dealers',
    category: 'sales-customers',
    icon: Store,
    tagline: 'Run a dealer network with credit control and clear targets.',
    description:
      'For manufacturers who sell through dealers, Dealer Management keeps the network in order: approved dealers, credit limits checked at the point of order, dealer price lists, targets, and the reports that show how each dealer is performing.',
    metaDescription:
      'CANARES Factoryx Dealer Management: dealer master, dealer approvals, credit-limit control, price lists, dealer targets, reports and alerts.',
    features: [
      { name: 'Dealer master', detail: 'One record per dealer, with contacts and commercial terms.' },
      { name: 'Dealer approvals', detail: 'Dealers are approved before they can trade.' },
      { name: 'Credit-limit control', detail: "Credit limits are checked so orders stay within what each dealer is allowed." },
      { name: 'Price lists', detail: 'Maintain dealer price lists so every quote uses the correct price.' },
      { name: 'Dealer targets', detail: 'Set targets and track progress against them.' },
      { name: 'Reports and alerts', detail: 'Dealer reports, and notifications when attention is needed.' },
    ],
    benefits: [
      'Credit exposure is controlled at the point of order, not after it.',
      'Dealers are quoted from the correct price list every time.',
      'Sales leadership can see which dealers are on target.',
    ],
    automations: [
      { label: 'Credit-limit check on dealer orders', kind: 'rule' },
      { label: 'Dealer approval', kind: 'approval' },
    ],
    related: ['orders-sales', 'crm-leads', 'billing-gst-tally'],
    screen: {
      title: 'Dealers',
      chips: [
        { label: 'Active', count: 64, tone: 'ok' },
        { label: 'Near limit', count: 5, tone: 'warn' },
        { label: 'On hold', count: 2, tone: 'alert' },
      ],
      columns: ['Dealer', 'Credit used', 'Target', 'Status'],
      rows: [
        ['Dealer 14', '62%', 'On target', 'Active'],
        ['Dealer 07', '94%', 'Behind', 'Near limit'],
        ['Dealer 22', '38%', 'Ahead', 'Active'],
        ['Dealer 03', '108%', 'Behind', 'On hold'],
      ],
      statusColumn: 3,
    },
  },
  {
    slug: 'crm-leads',
    number: '10',
    name: 'CRM & Leads',
    shortName: 'CRM',
    category: 'sales-customers',
    icon: Target,
    tagline: 'Every enquiry captured, assigned and followed up.',
    description:
      'CRM & Leads manages the path from enquiry to order. Leads arrive from sources including IndiaMART, are assigned automatically, and move through a pipeline with follow-up tasks and quotations until they are won or closed.',
    metaDescription:
      'CANARES Factoryx CRM & Leads: customer management, lead pipeline, IndiaMART integration, automatic lead assignment, follow-up tasks and quotations.',
    features: [
      { name: 'Customer management', detail: 'One customer record — GST number, contacts, addresses, credit terms — used across sales, billing and dispatch.' },
      { name: 'Lead pipeline', detail: 'Track leads from enquiry to won, lost or disqualified, with the source of each lead.' },
      { name: 'IndiaMART integration', detail: 'Enquiries from IndiaMART flow into the lead pipeline.' },
      { name: 'Automatic lead assignment', detail: 'New leads are assigned to sales staff automatically.' },
      { name: 'Follow-up tasks', detail: 'Follow-ups are scheduled as tasks, so no enquiry goes quiet.' },
      { name: 'Quotations', detail: 'Quotations with quantity, rate, discount and GST calculated; a won quote converts to a sales order.' },
    ],
    benefits: [
      'No enquiry waits for someone to notice it.',
      'Sales managers see pipeline value by stage.',
      'Won quotations become orders without re-entry.',
    ],
    automations: [
      { label: 'IndiaMART enquiries captured as leads', kind: 'rule' },
      { label: 'Automatic lead assignment', kind: 'rule' },
    ],
    related: ['orders-sales', 'dealer-management', 'field-sales', 'tasks-collaboration'],
    screen: {
      title: 'Lead pipeline',
      chips: [
        { label: 'New', count: 18, tone: 'info' },
        { label: 'Quoted', count: 11, tone: 'warn' },
        { label: 'Won', count: 7, tone: 'ok' },
      ],
      columns: ['Lead', 'Source', 'Assigned', 'Stage'],
      rows: [
        ['LD-7781', 'IndiaMART', 'Sales user 2', 'New'],
        ['LD-7779', 'Email', 'Sales user 1', 'Quoted'],
        ['LD-7772', 'WhatsApp', 'Sales user 3', 'Won'],
        ['LD-7783', 'IndiaMART', 'Sales user 1', 'New'],
      ],
      statusColumn: 3,
    },
  },
  {
    slug: 'orders-sales',
    number: '11',
    name: 'Orders & Sales',
    shortName: 'Orders',
    category: 'sales-customers',
    icon: FileText,
    tagline: 'The sales order at the centre of the factory.',
    description:
      'The sales order is where a commercial commitment becomes operational work. CANARES Factoryx carries each order through defined stages, from confirmation to production and dispatch, and launches the documents each department needs — in INR or USD, with customer part numbers preserved.',
    metaDescription:
      'CANARES Factoryx Orders & Sales: transfer orders, sales orders, proforma invoices, order status sheet, INR/USD support and customer part numbers.',
    features: [
      { name: 'Transfer orders', detail: 'Documented orders for moving goods between your own locations.' },
      { name: 'Sales orders', detail: 'Capture the customer PO, terms and delivery requirements, then move the order through its stages.' },
      { name: 'Proforma invoices', detail: 'Request advances with proforma invoices drawn from the order.' },
      { name: 'Order status sheet', detail: 'A single view of where every order stands.' },
      { name: 'INR/USD support', detail: 'Sell in Indian rupees or US dollars.' },
      { name: 'Customer part numbers', detail: "Keep the customer's own part numbers on orders and documents." },
    ],
    benefits: [
      'Everyone works from the same order, from sales to dispatch.',
      'Customers receive documents that carry their own part numbers.',
      'Order status questions are answered from one sheet.',
    ],
    automations: [{ label: 'Automatic sales order workflows', kind: 'rule' }],
    related: ['crm-leads', 'planning-mrp', 'dispatch', 'billing-gst-tally'],
    screen: {
      title: 'Order status sheet',
      chips: [
        { label: 'Confirmed', count: 9, tone: 'info' },
        { label: 'In production', count: 14, tone: 'warn' },
        { label: 'Dispatched', count: 22, tone: 'ok' },
      ],
      columns: ['Order', 'Customer', 'Currency', 'Stage'],
      rows: [
        ['SO-1192', 'Customer C', 'INR', 'Confirmed'],
        ['SO-1188', 'Customer R', 'USD', 'In production'],
        ['SO-1184', 'Customer C', 'INR', 'In production'],
        ['SO-1176', 'Customer H', 'INR', 'Dispatched'],
      ],
      statusColumn: 3,
    },
  },
  {
    slug: 'dispatch',
    number: '12',
    name: 'Dispatch Management',
    shortName: 'Dispatch',
    category: 'supply-chain',
    icon: Truck,
    tagline: 'Packing slips ready each day, every shipment documented.',
    description:
      'Dispatch brings packing, documentation and authorisation together. Packing slips are generated automatically every day, delivery challans and dispatch permissions control what leaves the gate, stock can be diverted when priorities change, and customers receive dispatch emails.',
    metaDescription:
      'CANARES Factoryx Dispatch Management: automatic daily packing slips, delivery challans, dispatch permissions, stock diversion and dispatch emails.',
    features: [
      { name: 'Automatic packing slips', detail: 'Packing slips are generated every day for orders that are ready to ship.' },
      { name: 'Delivery challans', detail: 'Challans with vehicle, transporter and e-way bill details, tracked until the signed copy returns.' },
      { name: 'Dispatch permissions', detail: 'Goods leave only with dispatch permission recorded.' },
      { name: 'Stock diversion', detail: 'Divert stock from one order to another when priorities change, with the change on record.' },
      { name: 'Dispatch emails', detail: 'Customers are notified by email when their goods are dispatched.' },
    ],
    benefits: [
      'Dispatch teams start the day with the paperwork prepared.',
      'Nothing leaves the plant without authorisation.',
      'Customers hear about shipments without making a phone call.',
    ],
    automations: [
      { label: 'Daily automatic packing slips', kind: 'scheduled' },
      { label: 'Dispatch permission', kind: 'approval' },
      { label: 'Dispatch email to customer', kind: 'rule' },
    ],
    related: ['orders-sales', 'inventory', 'quality', 'billing-gst-tally'],
    screen: {
      title: 'Dispatch',
      chips: [
        { label: 'Packing', count: 6, tone: 'neutral' },
        { label: 'Permission', count: 2, tone: 'warn' },
        { label: 'In transit', count: 5, tone: 'info' },
        { label: 'Delivered', count: 31, tone: 'ok' },
      ],
      columns: ['Dispatch', 'Order', 'Transporter', 'Stage'],
      rows: [
        ['DS-0912', 'SO-1176', 'Transporter 2', 'In transit'],
        ['DS-0915', 'SO-1181', 'Transporter 1', 'Permission'],
        ['DS-0910', 'SO-1169', 'Transporter 4', 'Delivered'],
        ['DS-0917', 'SO-1184', '—', 'Packing'],
      ],
      statusColumn: 3,
    },
  },
  {
    slug: 'billing-gst-tally',
    number: '13',
    name: 'Billing, GST & Tally',
    shortName: 'Billing',
    category: 'finance',
    icon: Receipt,
    tagline: 'GST-compliant invoices, kept in step with Tally.',
    description:
      'Billing produces tax invoices with GST calculated, generates e-invoices with IRN and QR codes, tracks payments and keeps Tally in step through two-way synchronisation — so accounts no longer re-enter what sales and dispatch have already recorded.',
    metaDescription:
      'CANARES Factoryx Billing, GST & Tally: tax invoices, GST e-invoicing with IRN and QR codes, two-way Tally synchronisation and payment tracking.',
    features: [
      { name: 'Tax invoices', detail: 'Invoices with CGST and SGST, or IGST, worked out from the transaction.' },
      { name: 'GST e-invoicing with IRN and QR codes', detail: 'E-invoices carry the Invoice Reference Number and QR code.' },
      { name: 'Two-way Tally synchronization', detail: 'Invoices and related records stay in step between CANARES Factoryx and Tally.' },
      { name: 'Payment tracking', detail: 'Follow each invoice from issued to part paid to paid.' },
    ],
    benefits: [
      'Accounts stops re-keying invoices into Tally.',
      'E-invoicing becomes part of billing, not a separate task.',
      'Outstanding payments are visible invoice by invoice.',
    ],
    automations: [{ label: 'Automatic invoice posting and Tally synchronisation', kind: 'rule' }],
    related: ['orders-sales', 'dispatch', 'dealer-management'],
    screen: {
      title: 'Tax invoices',
      chips: [
        { label: 'Issued', count: 12, tone: 'info' },
        { label: 'Part paid', count: 5, tone: 'warn' },
        { label: 'Paid', count: 48, tone: 'ok' },
      ],
      columns: ['Invoice', 'IRN', 'Tally', 'Payment'],
      rows: [
        ['INV-2611', 'Generated', 'Synced', 'Issued'],
        ['INV-2608', 'Generated', 'Synced', 'Part paid'],
        ['INV-2602', 'Generated', 'Synced', 'Paid'],
        ['INV-2599', 'Generated', 'Synced', 'Paid'],
      ],
      statusColumn: 3,
    },
  },
  {
    slug: 'hr-attendance',
    number: '14',
    name: 'HR & Attendance',
    shortName: 'HR',
    category: 'people',
    icon: Users,
    tagline: 'People, attendance and payroll in the same platform as the work.',
    description:
      'HR & Attendance gives the workforce its own application with single sign-on. Attendance is captured with GPS, roles are defined through job descriptions and KPIs, and leave, salary advances and payroll run through approvals.',
    metaDescription:
      'CANARES Factoryx HR & Attendance: HR application with single sign-on, GPS attendance, job descriptions and KPIs, salary advance approvals, leave management and payroll.',
    features: [
      { name: 'HR application with single sign-on', detail: 'A dedicated HR application that employees reach with their existing login.' },
      { name: 'GPS attendance', detail: 'Attendance marked with location, for plant and field staff.' },
      { name: 'Job descriptions and KPIs', detail: 'Define what each role is responsible for and how performance is measured.' },
      { name: 'Salary advance approvals', detail: 'Advance requests are routed for approval.' },
      { name: 'Leave management', detail: 'Apply for, approve and track leave.' },
      { name: 'Payroll', detail: 'Process payroll within the HR application.' },
    ],
    benefits: [
      'Attendance is recorded where people actually work.',
      'Every role has written responsibilities and measures.',
      'Leave and advance requests stop circulating on paper.',
    ],
    automations: [
      { label: 'Leave approval', kind: 'approval' },
      { label: 'Salary advance approval', kind: 'approval' },
    ],
    related: ['tasks-collaboration', 'field-sales', 'security-administration'],
    screen: {
      title: 'Attendance · today',
      chips: [
        { label: 'Present', count: 186, tone: 'ok' },
        { label: 'On leave', count: 9, tone: 'info' },
        { label: 'Pending approval', count: 4, tone: 'warn' },
      ],
      columns: ['Employee', 'Department', 'Check-in', 'Status'],
      rows: [
        ['Employee 104', 'Production', '07:52 · Plant', 'Present'],
        ['Employee 221', 'Field sales', '09:10 · Site', 'Present'],
        ['Employee 087', 'Quality', '—', 'On leave'],
        ['Employee 152', 'Stores', '—', 'Pending approval'],
      ],
      statusColumn: 3,
    },
  },
  {
    slug: 'tasks-collaboration',
    number: '15',
    name: 'Tasks & Collaboration',
    shortName: 'Tasks',
    category: 'people',
    icon: MessageSquare,
    tagline: 'Tasks, conversations and files in the same place as the operation.',
    description:
      'Tasks & Collaboration keeps day-to-day coordination inside the platform: tasks with owners and due dates, team chat, video meetings, follow-ups and shared files — fewer separate tools for teams to juggle.',
    metaDescription:
      'CANARES Factoryx Tasks & Collaboration: task management, team chat, video meetings, follow-ups and shared files.',
    features: [
      { name: 'Task management', detail: 'Assign tasks with owners and due dates, and track them to completion.' },
      { name: 'Team chat', detail: 'Conversations between colleagues and departments inside the platform.' },
      { name: 'Video meetings', detail: 'Meet face to face without leaving the platform.' },
      { name: 'Follow-ups', detail: 'Keep follow-ups visible until they are closed.' },
      { name: 'Shared files', detail: 'Share files with the people who need them.' },
    ],
    benefits: [
      'Commitments made in meetings become tasks with owners.',
      'Fewer decisions are lost in personal messaging apps.',
      'Teams spend less time switching between tools.',
    ],
    automations: [],
    related: ['hr-attendance', 'crm-leads', 'dashboards'],
    screen: {
      title: 'My tasks',
      chips: [
        { label: 'Due today', count: 5, tone: 'warn' },
        { label: 'Open', count: 17, tone: 'info' },
        { label: 'Done this week', count: 23, tone: 'ok' },
      ],
      columns: ['Task', 'Owner', 'Due', 'Status'],
      rows: [
        ['Confirm CT delivery with Supplier A', 'Purchase', 'Today', 'Due today'],
        ['Close NCR-0442 root cause', 'Quality', 'Tomorrow', 'Open'],
        ['Share revised layout with customer', 'Engineering', 'Fri', 'Open'],
        ['Update dispatch plan', 'Dispatch', 'Done', 'Done this week'],
      ],
      statusColumn: 3,
    },
  },
  {
    slug: 'field-sales',
    number: '16',
    name: 'Field Sales',
    shortName: 'Field Sales',
    category: 'sales-customers',
    icon: MapPin,
    tagline: 'Visits, expenses and approvals from the road.',
    description:
      'Field Sales gives teams on the move a simple way to report customer visits and claim expenses, and gives managers one-click approvals and expense reports.',
    metaDescription:
      'CANARES Factoryx Field Sales: sales visit reporting, expense claims, one-click approvals and expense reports.',
    features: [
      { name: 'Sales visit reporting', detail: 'Report each customer visit and its outcome from the field.' },
      { name: 'Expense claims', detail: 'Submit travel and visit expenses as they happen.' },
      { name: 'One-click approvals', detail: 'Managers approve claims in a single action.' },
      { name: 'Expense reports', detail: 'Review expenses by person and period.' },
    ],
    benefits: [
      'Managers know where their field team has been, and with what result.',
      'Expense claims stop piling up at month end.',
      'Approvals take seconds rather than a meeting.',
    ],
    automations: [{ label: 'One-click expense approval', kind: 'approval' }],
    related: ['crm-leads', 'hr-attendance', 'mobile'],
    screen: {
      title: 'Visit reports',
      chips: [
        { label: 'This week', count: 34, tone: 'info' },
        { label: 'Claims pending', count: 6, tone: 'warn' },
        { label: 'Approved', count: 21, tone: 'ok' },
      ],
      columns: ['Visit', 'Customer', 'Expense', 'Claim'],
      rows: [
        ['VR-1120', 'Customer N', '₹ 1,240', 'Claims pending'],
        ['VR-1118', 'Customer C', '₹ 860', 'Approved'],
        ['VR-1115', 'Dealer 14', '₹ 2,100', 'Approved'],
        ['VR-1121', 'Customer T', '₹ 540', 'Claims pending'],
      ],
      statusColumn: 3,
    },
  },
  {
    slug: 'security-administration',
    number: '17',
    name: 'Security & Administration',
    shortName: 'Security',
    category: 'platform',
    icon: ShieldCheck,
    tagline: 'The right access for every person in the plant.',
    description:
      'Security & Administration controls who can see and do what. 21 roles and per-user permissions shape each person’s access, a view-only role serves reviewers and observers, and support tickets and an SOP/ISO document library keep the system and its procedures in order.',
    metaDescription:
      'CANARES Factoryx Security & Administration: 21 roles, per-user permissions, view-only role, secure login, support tickets and SOP/ISO document library.',
    features: [
      { name: '21 roles', detail: 'Roles that reflect how responsibility is divided across a manufacturing business.' },
      { name: 'Per-user permissions', detail: 'Adjust an individual user’s access beyond their role.' },
      { name: 'View-only role', detail: 'Let people review records without the ability to create or change them.' },
      { name: 'Secure login', detail: 'Every user signs in to an authenticated account.' },
      { name: 'Support tickets', detail: 'Raise and track support requests from within the system.' },
      { name: 'SOP/ISO document library', detail: 'Keep standard operating procedures and ISO documentation in one controlled library.' },
    ],
    benefits: [
      'People see the modules they need — and only those.',
      'Reviewers can inspect records without risk of changes.',
      'Procedures live beside the system that runs them.',
    ],
    automations: [],
    related: ['dashboards', 'hr-attendance', 'design-engineering'],
    screen: {
      title: 'Roles & permissions',
      chips: [
        { label: 'Roles', count: 21, tone: 'info' },
        { label: 'Active users', count: 148, tone: 'ok' },
        { label: 'Open tickets', count: 3, tone: 'warn' },
      ],
      columns: ['Role', 'Purchase', 'Quality', 'Billing'],
      rows: [
        ['Purchase', 'Edit', 'View', 'No access'],
        ['Quality', 'View', 'Edit', 'No access'],
        ['Accounts', 'View', 'No access', 'Edit'],
        ['View-only', 'View', 'View', 'View'],
      ],
    },
  },
  {
    slug: 'mobile',
    number: '18',
    name: 'Mobile',
    shortName: 'Mobile',
    category: 'platform',
    icon: Smartphone,
    tagline: 'CANARES Factoryx in the pocket of every manager and employee.',
    description:
      'The interface adapts to phones and tablets, installs to the home screen like an app, and sends notifications — so approvals, attendance and updates don’t wait for someone to reach a desk.',
    metaDescription:
      'CANARES Factoryx Mobile: mobile-responsive interface, installable application for Android and iPhone, and notifications.',
    features: [
      { name: 'Mobile-responsive interface', detail: 'Every screen adapts to phones and tablets.' },
      { name: 'Installable application', detail: 'Install CANARES Factoryx to the home screen on Android and iPhone.' },
      { name: 'Notifications', detail: 'Alerts and approval requests reach people on their phones.' },
    ],
    benefits: [
      'Approvals happen wherever the approver is.',
      'Field and floor staff use the same system as the office.',
      'No separate app store rollout to manage.',
    ],
    automations: [],
    related: ['field-sales', 'hr-attendance', 'dashboards'],
    screen: {
      title: 'Notifications',
      chips: [
        { label: 'Approvals', count: 3, tone: 'warn' },
        { label: 'Alerts', count: 5, tone: 'alert' },
        { label: 'Updates', count: 12, tone: 'info' },
      ],
      columns: ['Notification', 'Module', 'Time', 'Type'],
      rows: [
        ['PO-2423 awaiting your approval', 'Purchase', '09:12', 'Approvals'],
        ['MCB-32A below reorder level', 'Inventory', '09:00', 'Alerts'],
        ['WO-3316 finished', 'Shop Floor', '08:41', 'Updates'],
        ['Leave request · Employee 152', 'HR', '08:15', 'Approvals'],
      ],
      statusColumn: 3,
    },
  },
];

export const moduleBySlug = (slug: string): ErpModule | undefined => modules.find((m) => m.slug === slug);

export const modulesInCategory = (id: ModuleCategoryId): ErpModule[] => modules.filter((m) => m.category === id);

/** Total named capabilities listed on the site (the full product has 109 features). */
export const namedFeatureCount = modules.reduce((sum, m) => sum + m.features.length, 0);
