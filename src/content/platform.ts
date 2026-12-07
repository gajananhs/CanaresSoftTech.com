/** Content for the Platform page. */

export interface ArchitectureLayer {
  id: string;
  name: string;
  summary: string;
  items: string[];
}

export const architecture: ArchitectureLayer[] = [
  {
    id: 'access',
    name: 'Access',
    summary: 'How people reach the platform — on any screen, with access shaped by their role.',
    items: ['Web interface', 'Mobile-responsive screens', 'Installable app (Android & iPhone)', 'Notifications', 'Secure login', 'HR single sign-on'],
  },
  {
    id: 'modules',
    name: 'Modules',
    summary: 'Eighteen modules covering every department, from engineering to finance and people.',
    items: ['Engineering & planning', 'Production & quality', 'Supply chain', 'Sales & customers', 'Finance & compliance', 'People & collaboration'],
  },
  {
    id: 'workflow',
    name: 'Workflow',
    summary: 'The layer that moves work between departments — on a schedule, by rule, or through approval.',
    items: ['Scheduled automation', 'Rule-based automation', 'Multi-level approvals', 'Email notifications', 'Daily alerts & reports', 'Stage tracking'],
  },
  {
    id: 'records',
    name: 'Shared records',
    summary: 'Master data and transactions recorded once and used by every module that needs them.',
    items: ['Items & BOMs', 'Customers & dealers', 'Suppliers', 'Employees', 'Orders & work orders', 'Stock ledger'],
  },
  {
    id: 'connect',
    name: 'Connections',
    summary: 'Links to the systems around your business.',
    items: ['Tally (two-way)', 'IndiaMART', 'WhatsApp', 'GST e-invoicing', 'Email', 'PO import'],
  },
];

export interface BusinessFlow {
  id: string;
  name: string;
  summary: string;
  steps: { label: string; module: string }[];
}

export const businessFlows: BusinessFlow[] = [
  {
    id: 'order-to-cash',
    name: 'Order to cash',
    summary: 'From the first enquiry to the payment in Tally.',
    steps: [
      { label: 'Lead (IndiaMART)', module: 'crm-leads' },
      { label: 'Quotation', module: 'crm-leads' },
      { label: 'Sales order', module: 'orders-sales' },
      { label: 'Proforma & advance', module: 'orders-sales' },
      { label: 'Dispatch', module: 'dispatch' },
      { label: 'Tax invoice & IRN', module: 'billing-gst-tally' },
      { label: 'Tally & payment', module: 'billing-gst-tally' },
    ],
  },
  {
    id: 'procure-to-pay',
    name: 'Procure to stock',
    summary: 'From a shortage to accepted material in stores.',
    steps: [
      { label: 'MRP / hourly run', module: 'planning-mrp' },
      { label: 'Indent', module: 'inventory' },
      { label: 'RFQ & comparison', module: 'supplier-management' },
      { label: 'PO approval', module: 'purchase' },
      { label: 'Supplier confirms', module: 'purchase' },
      { label: 'GIN & GRN', module: 'purchase' },
      { label: 'Incoming inspection', module: 'quality' },
    ],
  },
  {
    id: 'design-to-production',
    name: 'Design to production',
    summary: 'From a design request to a work order on the floor.',
    steps: [
      { label: 'Design request', module: 'design-engineering' },
      { label: 'Drawing & BOM', module: 'design-engineering' },
      { label: 'Electronic approval', module: 'design-engineering' },
      { label: 'Publish to production', module: 'design-engineering' },
      { label: 'Routing & MRP', module: 'planning-mrp' },
      { label: 'Work order', module: 'planning-mrp' },
      { label: 'Stage-wise build', module: 'shop-floor' },
    ],
  },
  {
    id: 'quality-loop',
    name: 'Quality loop',
    summary: 'From inspection to corrective action.',
    steps: [
      { label: 'QC gate', module: 'quality' },
      { label: 'Automatic NCR', module: 'quality' },
      { label: 'Rework', module: 'quality' },
      { label: 'Re-inspection', module: 'quality' },
      { label: 'Pre-dispatch inspection', module: 'quality' },
      { label: 'Complaint & action', module: 'quality' },
    ],
  },
];

export interface RoleView {
  role: string;
  gets: string;
  modules: string[];
}

export const roleViews: RoleView[] = [
  { role: 'Managing director', gets: 'CEO dashboard, on-time delivery board and daily department reports.', modules: ['dashboards'] },
  { role: 'Production manager', gets: 'Work orders by stage, daily production meeting, approvals and capacity.', modules: ['shop-floor', 'planning-mrp'] },
  { role: 'Purchase manager', gets: 'Hourly procurement output, PO approvals, supplier confirmations and RFQs.', modules: ['purchase', 'supplier-management'] },
  { role: 'Stores & inventory', gets: 'Stock ledger, reservations, transfers, minimum-stock alerts and GRNs.', modules: ['inventory'] },
  { role: 'Quality manager', gets: 'Inspection gates, NCRs, rework, calibration and complaints.', modules: ['quality'] },
  { role: 'Design engineer', gets: 'Design requests, controlled drawings, BOMs, ECR/ECN and NPD projects.', modules: ['design-engineering'] },
  { role: 'Sales & dealers', gets: 'Leads, quotations, sales orders, dealer credit and price lists.', modules: ['crm-leads', 'orders-sales', 'dealer-management'] },
  { role: 'Accounts', gets: 'Tax invoices, e-invoicing, Tally synchronisation and payment tracking.', modules: ['billing-gst-tally'] },
  { role: 'HR & employees', gets: 'GPS attendance, leave, salary advances, payroll and KPIs.', modules: ['hr-attendance'] },
  { role: 'Field sales', gets: 'Visit reports, expense claims and one-click approvals on mobile.', modules: ['field-sales', 'mobile'] },
];
