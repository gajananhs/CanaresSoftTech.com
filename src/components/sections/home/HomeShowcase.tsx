import { useRef, useState, type KeyboardEvent } from 'react';
import { SectionHeader } from '../../ui/SectionHeader';
import { AppFrame } from '../../previews/AppFrame';
import { LiveBoardView, ModuleScreenView, SalesOrderView } from '../../previews/Screens';
import { PreviewNote } from '../../ui/PreviewNote';
import { moduleBySlug } from '../../../content/modules';
import { cn } from '../../../lib/cn';

const mrp = moduleBySlug('planning-mrp')!;
const shop = moduleBySlug('shop-floor')!;
const quality = moduleBySlug('quality')!;
const stock = moduleBySlug('inventory')!;

/** Screens and annotations follow the CANARES Factoryx product walkthrough. */
const screens = [
  {
    id: 'board',
    name: 'Live board',
    title: 'Home · live board',
    active: 'dashboards',
    notes: [
      ['Every flow on one screen', 'Each card is a module; its chips count the documents waiting at each stage.'],
      ['Tap a chip to drill in', 'A chip opens the list already filtered to that stage.'],
      ['Start work fast', '“+ New” opens a blank form with the next document number filled in.'],
    ],
    render: () => <LiveBoardView />,
  },
  {
    id: 'order',
    name: 'Sales order',
    title: 'Sales order · SO-1192',
    active: 'orders-sales',
    notes: [
      ['Capture the customer PO', 'PO number and date, addresses, GST, payment and delivery terms in one form.'],
      ['Move it along', 'The order steps from Draft to Confirmed, In production and Dispatched.'],
      ['Launch the next document', 'Purchase requisition, work order, invoices, challan or dispatch — from the order.'],
    ],
    render: () => <SalesOrderView />,
  },
  {
    id: 'mrp',
    name: 'MRP run',
    title: mrp.screen.title,
    active: 'planning-mrp',
    notes: [
      ['Explodes every open order', 'The BOM of each open sales order becomes component requirements.'],
      ['Nets off what you have', 'Stock on hand and quantities already on open requisitions are subtracted.'],
      ['Raises the requisitions', 'A requisition is created for each shortage and the run is logged.'],
    ],
    render: () => <ModuleScreenView screen={mrp.screen} />,
  },
  {
    id: 'flow',
    name: 'Production flow',
    title: shop.screen.title,
    active: 'shop-floor',
    notes: [
      ['Follow every stage', 'Work orders move from material through assembly and testing to finished.'],
      ['See the board', 'Production flow shows work orders by stage at a glance.'],
      ['Finished books the stock', 'Completing a work order adds output to stock and issues its BOM components.'],
    ],
    render: () => <ModuleScreenView screen={shop.screen} activeChip={1} />,
  },
  {
    id: 'qc',
    name: 'Inspections',
    title: quality.screen.title,
    active: 'quality',
    notes: [
      ['Inspection at every gate', 'Incoming, in-process and final inspections, linked to the work order.'],
      ['Rejected quantity worked out', 'Enter inspected and accepted quantities; the rejected quantity follows.'],
      ['Failures raise NCRs', 'A failed inspection raises a non-conformance report and routes rework.'],
    ],
    render: () => <ModuleScreenView screen={quality.screen} activeChip={2} />,
  },
  {
    id: 'stock',
    name: 'Stock',
    title: stock.screen.title,
    active: 'inventory',
    notes: [
      ['Every movement logged', 'Receipts, issues, transfers and adjustments with date, location and reference.'],
      ['Mostly automatic', 'GRNs, finished work orders and dispatches post their own entries.'],
      ['Know what is free', 'Available stock is on hand minus quantity reserved for open orders.'],
    ],
    render: () => <ModuleScreenView screen={stock.screen} activeChip={1} />,
  },
];

/** Section 8 — product showcase (Experience B). */
export function HomeShowcase() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const screen = screens[active];

  /** Arrow keys, Home and End move between the screen tabs (in addition to Tab + Enter/Space). */
  const onTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const n = screens.length;
    let next: number | null = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % n;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + n) % n;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = n - 1;
    if (next !== null) {
      e.preventDefault();
      setActive(next);
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-32 lg:py-40" aria-labelledby="showcase-heading">
      {/* Faint drafting grid behind the product stage, faded out at the edges. */}
      <div
        aria-hidden="true"
        className="grid-blueprint pointer-events-none absolute inset-x-0 bottom-0 top-[38%] [mask-image:radial-gradient(ellipse_70%_60%_at_40%_45%,black,transparent)]"
      />
      <div className="container-x relative">
        <SectionHeader
          index="07"
          eyebrow="Inside CANARES Factoryx"
          title={<span id="showcase-heading">Screens built for the people who do the work.</span>}
          lede="Stage chips, one-tap next steps and forms that carry information forward. These previews are recreated from the CANARES Factoryx product walkthrough using sample data."
          align="split"
        />

        <div className="mt-14">
          <div role="tablist" aria-label="Product screens" className="no-scrollbar -mx-5 flex gap-1 relative overflow-x-auto border-b border-line px-5 sm:mx-0 sm:px-0">
            {screens.map((s, i) => (
              <button
                key={s.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                role="tab"
                type="button"
                id={`show-tab-${s.id}`}
                aria-selected={i === active}
                aria-controls="show-panel"
                onClick={() => setActive(i)}
                onKeyDown={(e) => onTabKeyDown(e, i)}
                className={cn(
                  'relative shrink-0 px-4 py-3.5 text-[0.95rem] font-medium transition-colors',
                  i === active ? 'text-ink-950' : 'text-steel-600 hover:text-ink-950',
                )}
              >
                <span className={cn('mr-2 font-mono text-[0.68rem]', i === active ? 'text-signal-700' : 'text-steel-500')}>{String(i + 1).padStart(2, '0')}</span>
                {s.name}
                <span aria-hidden="true" className={cn('absolute inset-x-3 -bottom-px h-0.5 bg-signal transition-transform duration-300', i === active ? 'scale-x-100' : 'scale-x-0')} />
              </button>
            ))}
          </div>

          <div id="show-panel" role="tabpanel" aria-labelledby={`show-tab-${screen.id}`} className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="min-w-0 lg:col-span-8">
              <div key={screen.id} className="page-enter">
                <AppFrame title={screen.title} active={screen.active}>
                  {screen.render()}
                </AppFrame>
              </div>
              <PreviewNote className="mt-4">
                Interface preview recreated from the product walkthrough · sample data, names masked
              </PreviewNote>
            </div>
            <ol key={`${screen.id}-notes`} className="divide-y divide-line border-y border-line lg:col-span-4 lg:mt-4 lg:self-start">
              {screen.notes.map(([title, text], i) => (
                <li key={title} className="page-enter flex gap-4 py-6" style={{ animationDelay: `${0.08 * i}s` }}>
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-signal/60 bg-white font-mono text-xs font-medium text-signal-700">{i + 1}</span>
                  <span>
                    <span className="block font-semibold text-ink-950">{title}</span>
                    <span className="mt-1 block text-[0.95rem] leading-relaxed text-steel-600">{text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
