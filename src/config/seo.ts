/**
 * Per-route SEO metadata. Used by the prerender script (static <head>) and by the
 * client-side `useDocumentMeta` hook on navigation, so both always agree.
 */
import { modules } from '../content/modules';

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  /** Optional structured-data type hint for the prerenderer. */
  schema?: 'home' | 'webpage' | 'contact' | 'module';
  /** Include in sitemap.xml. */
  index?: boolean;
  priority?: number;
}

const brand = 'CANARES Factoryx';

export const staticRoutes: RouteMeta[] = [
  {
    path: '/',
    title: `${brand} — Intelligent Manufacturing Platform | Human mind leads. Agents deliver.`,
    description:
      'Your entire factory, one intelligent system. CANARES Factoryx connects engineering, procurement, production, inventory, quality, sales and finance across 18 modules and 109 features — people lead, connected workflows and agents deliver.',
    schema: 'home',
    priority: 1.0,
  },
  {
    path: '/platform',
    title: `Platform Architecture — How ${brand} Connects Your Factory`,
    description:
      'See how CANARES Factoryx connects every department on one platform: shared master data, a workflow layer of rules, schedules and approvals, and 18 modules working from the same information.',
    priority: 0.9,
  },
  {
    path: '/modules',
    title: `All 18 Modules — ${brand} Module Directory`,
    description:
      'Explore all 18 CANARES Factoryx modules, from Design & Engineering and Planning & MRP to Quality, Purchase, Dispatch, Billing with GST & Tally, HR and Mobile.',
    priority: 0.9,
  },
  {
    path: '/automation',
    title: `AI & Automation — Human mind leads. Agents deliver. | ${brand}`,
    description:
      'People set direction and make the decisions; scheduled workflows, rule-based automation and AI agents carry out the work. Hourly automatic procurement, automatic work orders, NCR and rework workflows, daily packing slips, Tally posting, lead assignment and multi-level approvals — each labelled by how it works.',
    priority: 0.9,
  },
  {
    path: '/industries',
    title: `Industries — Where ${brand} Fits | Discrete Manufacturing ERP`,
    description:
      'How CANARES Factoryx supports engineered-product, component, fabrication, assembly and dealer-led manufacturers using capabilities that are standard across the platform.',
    priority: 0.8,
  },
  {
    path: '/integrations',
    title: `Integrations — Tally, IndiaMART, WhatsApp & GST e-Invoicing | ${brand}`,
    description:
      'CANARES Factoryx connects with Tally (two-way sync), IndiaMART lead capture, WhatsApp supplier confirmation, GST e-invoicing with IRN and QR codes, and email notifications.',
    priority: 0.8,
  },
  {
    path: '/security',
    title: `Security & Administration — Roles and Permissions | ${brand}`,
    description:
      '21 roles, per-user permissions, a view-only role, secure login, support tickets and an SOP/ISO document library — access control designed for the whole factory.',
    priority: 0.8,
  },
  {
    path: '/contact',
    title: `Book a Demo — ${brand}`,
    description:
      'Book a CANARES Factoryx demonstration. Tell us about your plant and we will walk you through the modules and workflows that matter to your operation.',
    schema: 'contact',
    priority: 0.9,
  },
  {
    path: '/privacy',
    title: `Privacy Notice — ${brand}`,
    description: 'How the CANARES Factoryx website handles information submitted through its enquiry form.',
    priority: 0.3,
  },
  {
    path: '/terms',
    title: `Website Terms of Use — ${brand}`,
    description: 'Terms that apply to use of the CANARES Factoryx marketing website.',
    priority: 0.3,
  },
];

export const moduleRoutes: RouteMeta[] = modules.map((m) => ({
  path: `/modules/${m.slug}`,
  title: `${m.name} — ${m.number} of 18 | ${brand}`,
  description: m.metaDescription,
  schema: 'module',
  priority: 0.7,
}));

export const notFoundMeta: RouteMeta = {
  path: '/404',
  title: `Page not found — ${brand}`,
  description: 'The page you were looking for could not be found.',
  index: false,
};

export const allRoutes: RouteMeta[] = [...staticRoutes, ...moduleRoutes];

export function getRouteMeta(pathname: string): RouteMeta {
  const normalised = pathname !== '/' ? pathname.replace(/\/+$/, '') : '/';
  return allRoutes.find((r) => r.path === normalised) ?? notFoundMeta;
}
