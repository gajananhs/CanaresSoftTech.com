import type { ReactNode } from 'react';
import { Bell, Search } from 'lucide-react';
import { modules } from '../../content/modules';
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
 * A recreated CANARES ERP application window used for interface previews.
 * Layout cues (role switcher, module menu, stage chips) follow the CANARES ERP product walkthrough.
 */
export function AppFrame({ title, active, actingAs = 'Production Manager', children, className, compact = false }: AppFrameProps) {
  const items = modules.filter((m) => sidebarSlugs.includes(m.slug));
  return (
    <div
      className={cn(
        'overflow-hidden rounded-[6px] bg-[#fbfaf7] text-ink-900 ring-1 ring-black/10',
        'shadow-[0_40px_80px_-30px_rgba(0,0,0,0.55),0_2px_6px_rgba(0,0,0,0.12)]',
        className,
      )}
      role="img"
      aria-label={`Interface preview: ${title}`}
    >
      {/* Top bar */}
      <div className="flex h-10 items-center gap-3 border-b border-white/5 bg-ink-900 px-3 text-white">
        <span className="text-[0.72rem] font-bold tracking-[0.08em]" style={{ fontStretch: '115%' }}>
          CANARES <span className="font-mono font-medium text-signal">ERP</span>
        </span>
        <span className="mx-1 hidden h-4 w-px bg-white/15 sm:block" />
        <span className="hidden min-w-0 flex-1 items-center gap-2 overflow-hidden whitespace-nowrap rounded-sm bg-white/[0.06] px-2 py-1 text-[0.65rem] text-steel-400 sm:flex">
          <Search className="size-3 shrink-0" aria-hidden="true" /> <span className="truncate">Search orders, items, suppliers…</span>
        </span>
        <span className="ml-auto flex items-center gap-2">
          <span className="hidden whitespace-nowrap rounded-sm bg-white/[0.08] px-2 py-1 font-mono text-[0.6rem] text-steel-200 md:inline">Acting as: {actingAs}</span>
          <span className="relative">
            <Bell className="size-3.5 text-steel-300" aria-hidden="true" />
            <span className="absolute -right-0.5 -top-0.5 size-1.5 rounded-full bg-signal" />
          </span>
        </span>
      </div>
      <div className="flex">
        {/* Sidebar */}
        {!compact && (
          <div className="hidden w-[9.5rem] shrink-0 border-r border-ink-900/[0.07] bg-[#f3f1ec] py-2 md:block">
            {items.map((m) => {
              const Icon = m.icon;
              const isActive = m.slug === active;
              return (
                <div
                  key={m.slug}
                  className={cn(
                    'mx-1.5 flex items-center gap-2 rounded-[3px] px-2 py-[0.34rem] text-[0.66rem]',
                    isActive ? 'bg-ink-900 text-white' : 'text-ink-700',
                  )}
                >
                  <Icon className={cn('size-3', isActive ? 'text-signal' : 'text-steel-500')} aria-hidden="true" />
                  <span className="truncate">{m.shortName}</span>
                </div>
              );
            })}
          </div>
        )}
        {/* Content */}
        <div className="min-w-0 flex-1 p-3 sm:p-4">
          <p className="mb-3 text-[0.8rem] font-semibold tracking-tight text-ink-950">{title}</p>
          {children}
        </div>
      </div>
    </div>
  );
}
