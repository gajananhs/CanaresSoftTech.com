import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { Logo } from '../ui/Logo';
import { cn } from '../../lib/cn';
import { primaryNav } from '../../content/navigation';
import { moduleCategories, modulesInCategory } from '../../content/modules';
import { site } from '../../config/site';

type MenuId = 'platform' | 'modules' | null;

const simpleLinks = [
  { label: 'AI & Automation', to: '/automation' },
  { label: 'Industries', to: '/industries' },
  { label: 'Integrations', to: '/integrations' },
  { label: 'Security', to: '/security' },
];

export function Header() {
  const [open, setOpen] = useState<MenuId>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const headerRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const platformId = useId();
  const modulesId = useId();

  // Close menus on navigation.
  useEffect(() => {
    setOpen(null);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Escape and outside click close the desktop mega menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
    };
    const onClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [open]);

  // Lock page scroll behind the mobile menu.
  useEffect(() => {
    document.documentElement.style.overflow = mobileOpen ? 'hidden' : '';
    // While the full-screen menu is open, keep the page behind it out of reach of keyboard and screen readers.
    const behind = [document.getElementById('main'), document.querySelector('#root footer')];
    behind.forEach((el) => el?.toggleAttribute('inert', mobileOpen));
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
      behind.forEach((el) => el?.removeAttribute('inert'));
    };
  }, [mobileOpen]);

  const hoverOpen = useCallback((id: MenuId) => {
    window.clearTimeout(closeTimer.current);
    setOpen(id);
  }, []);
  const hoverClose = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(null), 160);
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'relative inline-flex h-full items-center whitespace-nowrap px-2.5 text-[0.88rem] font-medium transition-colors xl:px-3 xl:text-[0.9rem]',
      isActive ? 'text-ink-950' : 'text-ink-700 hover:text-ink-950',
      'after:absolute after:inset-x-2.5 xl:after:inset-x-3 after:bottom-0 after:h-0.5 after:origin-left after:bg-signal after:transition-transform after:duration-300',
      isActive ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100',
    );

  const isPlatformActive = location.pathname === '/platform';
  const isModulesActive = location.pathname.startsWith('/modules');

  return (
    <header
      ref={headerRef}
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b text-ink-900 transition-[background-color,border-color,box-shadow] duration-300',
        scrolled || open || mobileOpen
          ? 'border-line bg-white shadow-[0_10px_30px_-24px_rgba(23,33,43,0.45)]'
          : 'border-line/70 bg-canvas/95',
      )}
      onMouseLeave={hoverClose}
    >
      <div className="container-x flex h-[4.5rem] items-center gap-6">
        <Link to="/" className="shrink-0 py-2" aria-label="CANARES Factoryx — home">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden h-full flex-1 items-stretch lg:flex">
          <ul className="flex h-full items-stretch">
            <li className="flex" onMouseEnter={() => hoverOpen('platform')}>
              <button
                type="button"
                aria-expanded={open === 'platform'}
                aria-controls={platformId}
                onClick={() => setOpen(open === 'platform' ? null : 'platform')}
                className={cn(
                  'relative inline-flex h-full items-center gap-1 whitespace-nowrap px-2.5 text-[0.88rem] font-medium transition-colors xl:px-3 xl:text-[0.9rem]',
                  open === 'platform' || isPlatformActive ? 'text-ink-950' : 'text-ink-700 hover:text-ink-950',
                  'after:absolute after:inset-x-2.5 xl:after:inset-x-3 after:bottom-0 after:h-0.5 after:bg-signal after:transition-transform after:duration-300',
                  open === 'platform' || isPlatformActive ? 'after:scale-x-100' : 'after:scale-x-0',
                )}
              >
                Platform
                <ChevronDown aria-hidden="true" className={cn('size-3.5 transition-transform duration-300', open === 'platform' && 'rotate-180')} />
              </button>
            </li>
            <li className="flex" onMouseEnter={() => hoverOpen('modules')}>
              <button
                type="button"
                aria-expanded={open === 'modules'}
                aria-controls={modulesId}
                onClick={() => setOpen(open === 'modules' ? null : 'modules')}
                className={cn(
                  'relative inline-flex h-full items-center gap-1 whitespace-nowrap px-2.5 text-[0.88rem] font-medium transition-colors xl:px-3 xl:text-[0.9rem]',
                  open === 'modules' || isModulesActive ? 'text-ink-950' : 'text-ink-700 hover:text-ink-950',
                  'after:absolute after:inset-x-2.5 xl:after:inset-x-3 after:bottom-0 after:h-0.5 after:bg-signal after:transition-transform after:duration-300',
                  open === 'modules' || isModulesActive ? 'after:scale-x-100' : 'after:scale-x-0',
                )}
              >
                Modules
                <ChevronDown aria-hidden="true" className={cn('size-3.5 transition-transform duration-300', open === 'modules' && 'rotate-180')} />
              </button>
            </li>
            {simpleLinks.map((l) => (
              <li key={l.to} className="flex" onMouseEnter={() => hoverOpen(null)}>
                <NavLink to={l.to} className={navLinkClass}>
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <Link to="/contact" className="btn btn-primary btn-sm hidden sm:inline-flex">
            Book a demo
            <ArrowRight aria-hidden="true" className="btn-arrow size-4" />
          </Link>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-sm text-ink-950 lg:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {/* Desktop mega menus */}
      <div
        id={platformId}
        className={cn(
          'absolute inset-x-0 top-full hidden border-b border-line bg-white shadow-[0_24px_48px_-28px_rgba(23,33,43,0.35)] lg:block',
          'origin-top transition-[opacity,transform,visibility] duration-300 ease-[var(--ease-out-expo)]',
          open === 'platform' ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0',
        )}
        onMouseEnter={() => hoverOpen('platform')}
      >
        <div className="container-x grid grid-cols-12 gap-10 py-10">
          <div className="col-span-4 border-r border-line pr-10">
            <p className="eyebrow text-signal-700">Platform</p>
            <p className="mt-4 text-2xl font-semibold leading-tight tracking-tight text-ink-950">One system from the drawing board to the dispatch bay.</p>
            <p className="mt-4 text-sm leading-relaxed text-steel-600">
              {site.facts.modules} integrated modules and {site.facts.features} features, working from the same information.
            </p>
            <Link to="/platform" className="link-arrow mt-6 text-sm text-ink-950" tabIndex={open === 'platform' ? 0 : -1}>
              Explore the platform <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <ul className="col-span-8 grid grid-cols-2 gap-x-10 gap-y-2">
            {primaryNav.platform.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  tabIndex={open === 'platform' ? 0 : -1}
                  className="group flex items-start justify-between gap-4 border-b border-line py-4 transition-colors hover:border-signal"
                >
                  <span>
                    <span className="block font-semibold text-ink-950">{item.label}</span>
                    <span className="mt-1 block text-sm text-steel-600">{item.description}</span>
                  </span>
                  <ArrowUpRight aria-hidden="true" className="mt-1 size-4 shrink-0 text-steel-500 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal-700" />
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/industries"
                tabIndex={open === 'platform' ? 0 : -1}
                className="group flex items-start justify-between gap-4 border-b border-line py-4 transition-colors hover:border-signal"
              >
                <span>
                  <span className="block font-semibold text-ink-950">Industries</span>
                  <span className="mt-1 block text-sm text-steel-600">Where CANARES Factoryx fits in discrete manufacturing</span>
                </span>
                <ArrowUpRight aria-hidden="true" className="mt-1 size-4 shrink-0 text-steel-500 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal-700" />
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div
        id={modulesId}
        className={cn(
          'absolute inset-x-0 top-full hidden max-h-[calc(100vh-4.5rem)] overflow-y-auto border-b border-line bg-white shadow-[0_24px_48px_-28px_rgba(23,33,43,0.35)] lg:block',
          'origin-top transition-[opacity,transform,visibility] duration-300 ease-[var(--ease-out-expo)]',
          open === 'modules' ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0',
        )}
        onMouseEnter={() => hoverOpen('modules')}
      >
        <div className="container-x py-10">
          <div className="mb-8 flex items-end justify-between gap-6 border-b border-line pb-6">
            <div>
              <p className="eyebrow text-signal-700">Modules</p>
              <p className="mt-3 text-2xl font-semibold tracking-tight text-ink-950">
                {site.facts.modules} modules. {site.facts.features} features. One connected factory.
              </p>
            </div>
            <Link to="/modules" className="link-arrow text-sm text-ink-950" tabIndex={open === 'modules' ? 0 : -1}>
              View the module directory <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <div className="grid grid-cols-4 gap-x-10 gap-y-8">
            {moduleCategories.map((cat) => (
              <div key={cat.id}>
                <p className="label-mono mb-3 text-steel-500">{cat.name}</p>
                <ul className="space-y-1">
                  {modulesInCategory(cat.id).map((m) => (
                    <li key={m.slug}>
                      <Link
                        to={`/modules/${m.slug}`}
                        tabIndex={open === 'modules' ? 0 : -1}
                        className="group flex items-baseline gap-3 py-1 text-[0.95rem] text-ink-800 transition-colors hover:text-ink-950"
                      >
                        <span className="font-mono text-[0.7rem] text-steel-500 transition-colors group-hover:text-signal-700">{m.number}</span>
                        <span className="underline-offset-4 group-hover:underline">{m.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <MobileMenu open={mobileOpen} />
    </header>
  );
}

function MobileMenu({ open }: { open: boolean }) {
  const [section, setSection] = useState<MenuId>(null);
  return (
    <div
      id="mobile-menu"
      className={cn(
        'fixed inset-x-0 bottom-0 top-[4.5rem] overflow-y-auto bg-white lg:hidden',
        'transition-[opacity,visibility] duration-300',
        open ? 'visible opacity-100' : 'invisible opacity-0',
      )}
      aria-hidden={!open}
      inert={!open}
    >
      <nav aria-label="Mobile" className="container-x flex min-h-full flex-col pb-10 pt-4">
        <ul className="divide-y divide-line border-b border-line">
          <li>
            <button
              type="button"
              className="flex w-full items-center justify-between py-5 text-left text-xl font-semibold"
              aria-expanded={section === 'platform'}
              onClick={() => setSection(section === 'platform' ? null : 'platform')}
            >
              Platform
              <ChevronDown aria-hidden="true" className={cn('size-5 transition-transform', section === 'platform' && 'rotate-180')} />
            </button>
            <div className={cn('grid transition-[grid-template-rows] duration-300', section === 'platform' ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
              <ul className="overflow-hidden">
                {[...primaryNav.platform, { label: 'Industries', to: '/industries', description: '' }].map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="block py-2.5 pl-1 text-ink-700 hover:text-ink-950">
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li className="h-4" aria-hidden="true" />
              </ul>
            </div>
          </li>
          <li>
            <button
              type="button"
              className="flex w-full items-center justify-between py-5 text-left text-xl font-semibold"
              aria-expanded={section === 'modules'}
              onClick={() => setSection(section === 'modules' ? null : 'modules')}
            >
              Modules
              <ChevronDown aria-hidden="true" className={cn('size-5 transition-transform', section === 'modules' && 'rotate-180')} />
            </button>
            <div className={cn('grid transition-[grid-template-rows] duration-300', section === 'modules' ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
              <div className="overflow-hidden">
                <Link to="/modules" className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-signal-700">
                  All 18 modules <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
                {moduleCategories.map((cat) => (
                  <div key={cat.id} className="mb-4">
                    <p className="label-mono mb-1.5 text-steel-500">{cat.name}</p>
                    <ul>
                      {modulesInCategory(cat.id).map((m) => (
                        <li key={m.slug}>
                          <Link to={`/modules/${m.slug}`} className="flex items-baseline gap-3 py-1.5 text-ink-700 hover:text-ink-950">
                            <span className="font-mono text-[0.7rem] text-steel-500">{m.number}</span>
                            {m.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </li>
          {simpleLinks.map((l) => (
            <li key={l.to}>
              <Link to={l.to} className="block py-5 text-xl font-semibold">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-10">
          <p className="mb-4 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-steel-500">{site.tagline}</p>
          <Link to="/contact" className="btn btn-primary w-full">
            Book a demo <ArrowRight aria-hidden="true" className="btn-arrow size-4" />
          </Link>
        </div>
      </nav>
    </div>
  );
}
