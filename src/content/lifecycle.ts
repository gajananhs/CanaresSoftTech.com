/**
 * The manufacturing lifecycle used by the Factory OS visualisation.
 * Each stage maps to real CANARES Factoryx modules.
 */
export interface LifecycleStage {
  id: string;
  name: string;
  code: string;
  role: string;
  summary: string;
  modules: string[];
  receives: string[];
  handsOff: string[];
  processes: string[];
  benefits: string[];
}

export const lifecycle: LifecycleStage[] = [
  {
    id: 'engineering',
    name: 'Engineering',
    code: 'ENG',
    role: 'Defines what will be built',
    summary:
      'Engineering turns requests into controlled items, drawings and bills of materials. Changes go through ECR/ECN approval, and released designs are published to production.',
    modules: ['design-engineering', 'planning-mrp'],
    receives: ['Design requests from sales and customers', 'Quality feedback and complaints'],
    handsOff: ['Approved BOM and drawings to planning', 'Released revisions to the shop floor'],
    processes: ['Design requests', 'Controlled drawings', 'Electronic approvals', 'ECR/ECN', 'NPD projects', 'Publish to production'],
    benefits: ['Production always builds the approved revision', 'Every change has an approval on record'],
  },
  {
    id: 'planning',
    name: 'Planning',
    code: 'PLN',
    role: 'Decides what to make, buy and when',
    summary:
      'Planning explodes BOMs against open orders, nets off stock and open requisitions, checks capacity and generates work orders for approval.',
    modules: ['planning-mrp', 'orders-sales'],
    receives: ['Confirmed sales orders', 'Approved BOMs and routings'],
    handsOff: ['Requisitions for shortages to procurement', 'Approved work orders to production'],
    processes: ['MRP execution', 'Capacity planning', 'Production routing', 'Automatic work orders', 'Production approval'],
    benefits: ['Shortages found from demand, not at the stores counter', 'Work orders without re-keying'],
  },
  {
    id: 'procurement',
    name: 'Procurement',
    code: 'PRC',
    role: 'Secures material on time',
    summary:
      'An hourly automatic procurement run turns shortages into purchase workflows. Suppliers are approved and compared, orders go through approval, and suppliers confirm by link or WhatsApp.',
    modules: ['purchase', 'supplier-management'],
    receives: ['Requisitions from MRP', 'Material indents from inventory'],
    handsOff: ['Confirmed purchase orders', 'Material arrivals to stores via GIN/GRN'],
    processes: ['Hourly automatic procurement', 'RFQ & quotation comparison', 'PO approval', 'WhatsApp/link confirmation', 'GIN & GRN'],
    benefits: ['Shortages become purchase action within the hour', 'Fewer follow-up calls to suppliers'],
  },
  {
    id: 'inventory',
    name: 'Inventory',
    code: 'INV',
    role: 'Knows what is available',
    summary:
      'Inventory records every receipt, issue and transfer, reserves stock for open orders, raises alerts at minimum levels and can create material indents automatically.',
    modules: ['inventory', 'shop-floor'],
    receives: ['Accepted goods from GRN', 'Finished goods from production'],
    handsOff: ['Material issues to production', 'Available stock to dispatch'],
    processes: ['Stock ledger', 'Transfers', 'Reservations', 'Minimum-stock alerts', 'Automatic indents', 'Store-wise stock'],
    benefits: ['Available stock you can rely on', 'Replenishment before stock-outs'],
  },
  {
    id: 'production',
    name: 'Production',
    code: 'PRD',
    role: 'Makes the product',
    summary:
      'Work orders move through defined shop stages on a production board. Batches are tracked, assembly issues are recorded, and job work with subcontractors is followed out and back.',
    modules: ['shop-floor', 'planning-mrp', 'dashboards'],
    receives: ['Approved work orders', 'Issued materials from stores'],
    handsOff: ['Work for inspection at quality gates', 'Finished goods into stock'],
    processes: ['Stage-wise flow', 'Batch tracking', 'Assembly issue', 'Job work & subcontracting', 'Daily production meeting'],
    benefits: ['Status visible without walking the floor', 'Traceable batches'],
  },
  {
    id: 'quality',
    name: 'Quality',
    code: 'QAS',
    role: 'Protects the customer',
    summary:
      'Inspection gates sit at incoming, in-process and pre-dispatch points. Failures raise NCRs automatically and route into rework; calibration and complaints are managed alongside.',
    modules: ['quality'],
    receives: ['Incoming material', 'Work in progress at each gate', 'Finished goods before dispatch'],
    handsOff: ['Accepted goods onward', 'NCRs and rework to production', 'Supplier quality data to purchase'],
    processes: ['QC gates', 'Automatic NCR', 'Rework', 'Incoming SPC', 'Calibration', 'Complaints', 'Pre-dispatch inspection'],
    benefits: ['No defect goes unrecorded', 'Problems caught at the gate, not at the customer'],
  },
  {
    id: 'dispatch',
    name: 'Dispatch',
    code: 'DSP',
    role: 'Gets it to the customer',
    summary:
      'Packing slips are generated daily, dispatch permissions control what leaves, delivery challans carry transport details, and customers are notified by email.',
    modules: ['dispatch', 'orders-sales'],
    receives: ['Inspected finished goods', 'Order and delivery details'],
    handsOff: ['Dispatch details to billing', 'Dispatch email to the customer'],
    processes: ['Automatic packing slips', 'Dispatch permissions', 'Delivery challans', 'Stock diversion', 'Dispatch emails'],
    benefits: ['Paperwork ready every morning', 'Nothing leaves without authorisation'],
  },
  {
    id: 'finance',
    name: 'Finance',
    code: 'FIN',
    role: 'Closes the loop',
    summary:
      'Tax invoices are created with GST calculated and e-invoice IRN and QR codes, posted to Tally through two-way synchronisation, and tracked until paid.',
    modules: ['billing-gst-tally', 'dealer-management'],
    receives: ['Dispatch records', 'Order pricing and terms'],
    handsOff: ['Invoices to Tally', 'Payment status to sales and leadership'],
    processes: ['Tax invoices', 'GST e-invoicing (IRN & QR)', 'Two-way Tally sync', 'Payment tracking', 'Dealer credit control'],
    benefits: ['No re-keying into Tally', 'Payments visible invoice by invoice'],
  },
];
