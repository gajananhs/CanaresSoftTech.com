export interface NavLinkItem {
  label: string;
  to: string;
  description?: string;
}

export const primaryNav = {
  platform: [
    { label: 'Platform overview', to: '/platform', description: 'How every department connects on one system' },
    { label: 'AI & Automation', to: '/automation', description: 'Scheduled, rule-based and approval workflows' },
    { label: 'Integrations', to: '/integrations', description: 'Tally, IndiaMART, WhatsApp, GST e-invoicing' },
    { label: 'Security & Administration', to: '/security', description: '21 roles, per-user permissions, view-only access' },
  ] satisfies NavLinkItem[],
};

export const footerNav: { heading: string; links: NavLinkItem[] }[] = [
  {
    heading: 'Platform',
    links: [
      { label: 'Platform overview', to: '/platform' },
      { label: 'AI & Automation', to: '/automation' },
      { label: 'Integrations', to: '/integrations' },
      { label: 'Security', to: '/security' },
      { label: 'Industries', to: '/industries' },
    ],
  },
  {
    heading: 'Operations',
    links: [
      { label: 'Design & Engineering', to: '/modules/design-engineering' },
      { label: 'Planning & MRP', to: '/modules/planning-mrp' },
      { label: 'Shop Floor', to: '/modules/shop-floor' },
      { label: 'Quality Management', to: '/modules/quality' },
      { label: 'Inventory Management', to: '/modules/inventory' },
      { label: 'Purchase Management', to: '/modules/purchase' },
    ],
  },
  {
    heading: 'Commercial',
    links: [
      { label: 'CRM & Leads', to: '/modules/crm-leads' },
      { label: 'Orders & Sales', to: '/modules/orders-sales' },
      { label: 'Dealer Management', to: '/modules/dealer-management' },
      { label: 'Dispatch Management', to: '/modules/dispatch' },
      { label: 'Billing, GST & Tally', to: '/modules/billing-gst-tally' },
      { label: 'All 18 modules', to: '/modules' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'Book a demo', to: '/contact' },
      { label: 'Contact', to: '/contact' },
      { label: 'Privacy notice', to: '/privacy' },
      { label: 'Terms of use', to: '/terms' },
    ],
  },
];
