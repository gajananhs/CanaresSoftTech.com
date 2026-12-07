/**
 * Industry segments where CANARES Factoryx's standard capabilities apply. CANARES Factoryx is a general
 * manufacturing platform; none of these segments implies industry-specific functionality.
 */
export interface Industry {
  id: string;
  name: string;
  challenge: string;
  fit: string;
  capabilities: { label: string; module: string }[];
}

export const industries: Industry[] = [
  {
    id: 'electrical-panels',
    name: 'Electrical panels & control systems',
    challenge: 'Order-specific builds with long component lists, revision changes from customers and staged assembly, wiring and testing.',
    fit: 'Multi-level BOMs and ECNs keep each build on the approved revision; stage-wise production tracks assembly through testing; pre-dispatch inspection closes it out.',
    capabilities: [
      { label: 'Bill of Materials & ECR/ECN', module: 'design-engineering' },
      { label: 'Stage-wise production flow', module: 'shop-floor' },
      { label: 'Pre-dispatch inspection', module: 'quality' },
      { label: 'MRP execution', module: 'planning-mrp' },
    ],
  },
  {
    id: 'machinery',
    name: 'Industrial machinery & equipment',
    challenge: 'Engineering-led products, new product introductions, sub-assemblies and a mix of in-house and subcontracted operations.',
    fit: 'NPD projects and publish-to-production give engineering a controlled release; routing and capacity planning schedule the shop; job work tracks subcontracted operations.',
    capabilities: [
      { label: 'New Product Development projects', module: 'design-engineering' },
      { label: 'Production routing & capacity', module: 'planning-mrp' },
      { label: 'Job work & subcontracting', module: 'shop-floor' },
      { label: 'Customer complaints', module: 'quality' },
    ],
  },
  {
    id: 'components',
    name: 'Auto components & precision engineering',
    challenge: 'Customer part numbers, demanding incoming quality, calibrated gauges and tight delivery commitments to OEM customers.',
    fit: 'Customer part numbers carry through orders and documents; incoming inspection with SPC and calibration management support quality; the on-time delivery board watches every promise.',
    capabilities: [
      { label: 'Customer part numbers', module: 'orders-sales' },
      { label: 'Incoming inspection with SPC', module: 'quality' },
      { label: 'Calibration management', module: 'quality' },
      { label: 'On-time delivery board', module: 'dashboards' },
    ],
  },
  {
    id: 'fabrication',
    name: 'Fabrication & metal products',
    challenge: 'Raw material planning, outsourced processes such as coating or machining, and work moving through several shop stages.',
    fit: 'MRP plans material against open orders, job work follows material to subcontractors and back, and batch tracking keeps production traceable.',
    capabilities: [
      { label: 'MRP execution', module: 'planning-mrp' },
      { label: 'Job work & subcontracting', module: 'shop-floor' },
      { label: 'Batch tracking', module: 'shop-floor' },
      { label: 'Stock transfers', module: 'inventory' },
    ],
  },
  {
    id: 'assemblies',
    name: 'Electrical & electronic assemblies',
    challenge: 'Many small components, frequent shortages and assembly that stops the moment one part is missing.',
    fit: 'Hourly automatic procurement and minimum-stock alerts act on shortages early; reservations protect stock for open orders; assembly issue tracks component consumption.',
    capabilities: [
      { label: 'Hourly automatic procurement', module: 'purchase' },
      { label: 'Minimum-stock alerts', module: 'inventory' },
      { label: 'Inventory reservations', module: 'inventory' },
      { label: 'Assembly issue', module: 'shop-floor' },
    ],
  },
  {
    id: 'material-handling',
    name: 'Material handling & conveyor systems',
    challenge: 'Project-style orders that combine engineering, fabrication, bought-out items, site dispatch and staged billing.',
    fit: 'Design requests and BOMs connect engineering to planning; proforma invoices collect advances; delivery challans and dispatch permissions control what leaves for site.',
    capabilities: [
      { label: 'Design requests & BOM', module: 'design-engineering' },
      { label: 'Proforma invoices', module: 'orders-sales' },
      { label: 'Delivery challans', module: 'dispatch' },
      { label: 'Field sales visit reporting', module: 'field-sales' },
    ],
  },
  {
    id: 'dealer-led',
    name: 'Dealer-led product manufacturers',
    challenge: 'Selling through a dealer network means managing credit exposure, price lists and targets alongside the factory.',
    fit: 'Dealer Management enforces credit limits and price lists, tracks targets, and connects dealer orders to production and dispatch.',
    capabilities: [
      { label: 'Credit-limit control', module: 'dealer-management' },
      { label: 'Dealer price lists & targets', module: 'dealer-management' },
      { label: 'Field sales', module: 'field-sales' },
      { label: 'Two-way Tally sync', module: 'billing-gst-tally' },
    ],
  },
  {
    id: 'exporters',
    name: 'Export-oriented manufacturers',
    challenge: 'Domestic and export customers side by side, with different currencies and customer-specific documentation.',
    fit: 'Orders can be raised in INR or USD, customer part numbers appear on documents, and proforma invoices handle advance payments.',
    capabilities: [
      { label: 'INR/USD support', module: 'orders-sales' },
      { label: 'Customer part numbers', module: 'orders-sales' },
      { label: 'Proforma invoices', module: 'orders-sales' },
      { label: 'Pre-dispatch inspection', module: 'quality' },
    ],
  },
];
