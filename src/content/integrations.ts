/**
 * Integrations confirmed in the CANARES Factoryx capability list. Do not add systems here unless the
 * product team confirms them.
 */
export interface Integration {
  id: string;
  name: string;
  category: string;
  direction: 'two-way' | 'inbound' | 'outbound' | 'built-in';
  directionLabel: string;
  summary: string;
  details: string[];
  modules: string[];
}

export const integrations: Integration[] = [
  {
    id: 'tally',
    name: 'Tally',
    category: 'Accounting',
    direction: 'two-way',
    directionLabel: 'Two-way synchronisation',
    summary: 'Invoices created in CANARES Factoryx are posted to Tally automatically, and two-way synchronisation keeps both systems in step.',
    details: ['Automatic invoice posting', 'Two-way synchronisation', 'No manual re-entry by accounts'],
    modules: ['billing-gst-tally'],
  },
  {
    id: 'indiamart',
    name: 'IndiaMART',
    category: 'Lead capture',
    direction: 'inbound',
    directionLabel: 'Inbound leads',
    summary: 'Enquiries received through IndiaMART flow into the CANARES Factoryx lead pipeline, where they are assigned automatically.',
    details: ['Enquiries become leads', 'Source recorded on each lead', 'Automatic assignment and follow-up'],
    modules: ['crm-leads'],
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    category: 'Supplier communication',
    direction: 'outbound',
    directionLabel: 'Outbound with confirmation',
    summary: 'Purchase orders reach suppliers on WhatsApp, and suppliers confirm them directly — the confirmation is recorded against the order.',
    details: ['PO sent by WhatsApp', 'Supplier confirms without an account', 'Confirmation recorded on the PO'],
    modules: ['purchase', 'supplier-management'],
  },
  {
    id: 'gst-einvoice',
    name: 'GST e-invoicing',
    category: 'Tax compliance',
    direction: 'two-way',
    directionLabel: 'IRN and QR code',
    summary: 'Tax invoices are generated as GST e-invoices carrying the Invoice Reference Number (IRN) and QR code.',
    details: ['IRN on every e-invoice', 'QR code on the invoice', 'CGST/SGST or IGST worked out automatically'],
    modules: ['billing-gst-tally'],
  },
  {
    id: 'email',
    name: 'Email notifications',
    category: 'Notifications',
    direction: 'outbound',
    directionLabel: 'Outbound',
    summary: 'Approvers receive email notifications at each level of an approval workflow, and customers receive dispatch emails.',
    details: ['Multi-level approval notifications', 'Dispatch emails to customers', 'Business and production alerts'],
    modules: ['purchase', 'dispatch', 'dashboards'],
  },
  {
    id: 'supplier-links',
    name: 'Supplier confirmation links',
    category: 'Supplier communication',
    direction: 'outbound',
    directionLabel: 'Outbound with confirmation',
    summary: 'Suppliers can confirm purchase orders from a link, without logging in to CANARES Factoryx.',
    details: ['One link per purchase order', 'No supplier login needed', 'Confirmation recorded on the PO'],
    modules: ['purchase'],
  },
  {
    id: 'hr-sso',
    name: 'HR application single sign-on',
    category: 'Identity',
    direction: 'built-in',
    directionLabel: 'Single sign-on',
    summary: 'Employees reach the HR application with single sign-on, using the same login as the rest of CANARES Factoryx.',
    details: ['One login for CANARES Factoryx and HR', 'Attendance, leave and payroll in the HR app'],
    modules: ['hr-attendance'],
  },
  {
    id: 'po-import',
    name: 'Purchase order import',
    category: 'Data import',
    direction: 'inbound',
    directionLabel: 'Import',
    summary: 'Purchase orders can be imported into CANARES Factoryx instead of being re-keyed.',
    details: ['Import instead of re-entry', 'Imported orders follow the standard workflow'],
    modules: ['purchase'],
  },
];
