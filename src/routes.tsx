import { matchPath } from 'react-router';
import { lazyPage, type PreloadablePage } from './lib/lazyPage';

export interface AppRoute {
  path: string;
  page: PreloadablePage;
}

const pages = {
  home: lazyPage(() => import('./pages/HomePage')),
  platform: lazyPage(() => import('./pages/PlatformPage')),
  modules: lazyPage(() => import('./pages/ModulesPage')),
  moduleDetail: lazyPage(() => import('./pages/ModuleDetailPage')),
  automation: lazyPage(() => import('./pages/AutomationPage')),
  industries: lazyPage(() => import('./pages/IndustriesPage')),
  integrations: lazyPage(() => import('./pages/IntegrationsPage')),
  security: lazyPage(() => import('./pages/SecurityPage')),
  contact: lazyPage(() => import('./pages/ContactPage')),
  privacy: lazyPage(() => import('./pages/PrivacyPage')),
  terms: lazyPage(() => import('./pages/TermsPage')),
  notFound: lazyPage(() => import('./pages/NotFoundPage')),
};

export const routeTable: AppRoute[] = [
  { path: '/', page: pages.home },
  { path: '/platform', page: pages.platform },
  { path: '/modules', page: pages.modules },
  { path: '/modules/:slug', page: pages.moduleDetail },
  { path: '/automation', page: pages.automation },
  { path: '/industries', page: pages.industries },
  { path: '/integrations', page: pages.integrations },
  { path: '/security', page: pages.security },
  { path: '/contact', page: pages.contact },
  { path: '/privacy', page: pages.privacy },
  { path: '/terms', page: pages.terms },
  { path: '*', page: pages.notFound },
];

export function findRoute(pathname: string): AppRoute {
  return (
    routeTable.find((r) => r.path !== '*' && matchPath({ path: r.path, end: true }, pathname)) ??
    (routeTable.find((r) => r.path === '*') as AppRoute)
  );
}

export function preloadRoute(pathname: string): Promise<void> {
  return findRoute(pathname).page.preload();
}

export function preloadAllRoutes(): Promise<void[]> {
  return Promise.all(routeTable.map((r) => r.page.preload()));
}
