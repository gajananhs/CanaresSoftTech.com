import type { ReactNode } from 'react';
import { Bell, Search, UserRound } from 'lucide-react';
import { modules } from '../../content/modules';
import { Logo } from '../ui/Logo';
import { cn } from '../../lib/cn';

interface AppFrameProps {
  title: string;
  /** Module slug highlighted in the sidebar. */
  active?: string;
  actingAs?: string;
  children: ReactNode;
  className?: string;
  compact?: boolean;
}

const sidebarSlugs = ['dashboards', 'design-engineering', 'planning-mrp', 'shop-floor', 'quality', 'inventory', 'purchase', 'orders-sales', 'dispatch', 'billing-gst-tally', 'hr-attendance'];

/**
 * A recreated CANARES Factoryx application window used for interface previews.
 * Layout cues (role switcher, module menu, stage chips) follow the CANARES Factoryx product walkthrough.
 */
export function AppFrame({ title, active, actingAs = 'Production Manager', children, className, compact = false }: AppFrameProps) {
  const items = modules.filter((m) => sidebarSlugs.includes(m.slug));
  return (
    <div
      className={cn('overflow-hidden rounded-[10px] border border-line bg-white text-ink-900 shadow-float', className)}
      role="img"
      aria-label={`Interface preview: ${title}`}
    >
      {/* Top bar */}
      <div className="flex h-11 items-center gap-3 border-b border-line bg-white px-3.5">
        {/* Product mark at in-app scale (zoom keeps the official lockup's proportions and layout box). */}
        <Logo className="shrink-0 [zoom:0.62]" />
        <span className="mx-1 hidden h-4 w-px bg-line sm:block" />
        <span className="hidden h-7 min-w-0 max-w-[22rem] flex-1 items-center gap-2 overflow-hidden whitespace-nowrap rounded-[5px] border border-line bg-ivory px-2.5 text-[0.65rem] text-steel-500 sm:flex">
          <Search className="size-3 shrink-0 text-steel-400" aria-hidden="true" /> <span className="truncate">Search orders, items, suppliers…</span>
        </span>
        <span className="ml-auto flex items-center gap-3">
          <span className="hidden items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-white py-[0.2rem] pl-[0.2rem] pr-2.5 font-mono text-[0.6rem] text-ink-700 md:inline-flex">
            <span className="flex size-[1.1rem] items-center justify-center rounded-full bg-signal-soft text-signal-700">
              <UserRound className="size-2.5" aria-hidden="true" strokeWidth={2.2} />
            </span>
            Acting as: {actingAs}
          </span>
          <span className="relative">
            <Bell className="size-3.5 text-steel-500" aria-hidden="true" />
            <span className="absolute -right-0.5 -top-0.5 size-1.5 rounded-full bg-signal ring-2 ring-white" />
          </span>
        </span>
      </div>
      <div className="flex">
        {/* Sidebar */}
        {!compact && (
          <div className="hidden w-[9.75rem] shrink-0 border-r border-line bg-ivory px-2 py-2.5 md:block">
            {items.map((m) => {
              const Icon = m.icon;
              const isActive = m.slug === active;
              return (
                <div
                  key={m.slug}
                  className={cn(
                    'relative flex items-center gap-2 rounded-[5px] px-2 py-[0.36rem] text-[0.66rem]',
                    isActive ? 'bg-signal-soft font-semibold text-signal-700' : 'text-ink-700',
                  )}
                >
                  {isActive && <span aria-hidden="true" className="absolute -left-2 top-1/2 h-3.5 w-[3px] -translate-y-1/2 rounded-r-full bg-signal" />}
                  <Icon className={cn('size-3 shrink-0', isActive ? 'text-signal' : 'text-steel-500')} aria-hidden="true" />
                  <span className="truncate">{m.shortName}</span>
                </div>
              );
            })}
          </div>
        )}
        {/* Content */}
        <div className="min-w-0 flex-1 bg-canvas p-3 sm:p-4">
          <p className="mb-3 text-[0.82rem] font-semibold tracking-tight text-ink-950">{title}</p>
          {children}
        </div>
      </div>
    </div>
  );
}
