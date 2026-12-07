import type { ReactNode } from 'react';
import { Bell, Check, ChevronRight, MapPin, X } from 'lucide-react';
import { cn } from '../../lib/cn';

export function PhoneFrame({ children, label, className }: { children: ReactNode; label: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={`Mobile interface preview: ${label}`}
      className={cn(
        'relative w-[15.5rem] shrink-0 rounded-[2.1rem] bg-ink-950 p-[0.45rem] ring-1 ring-white/15',
        'shadow-[0_40px_70px_-25px_rgba(0,0,0,0.6)]',
        className,
      )}
    >
      <div className="relative h-[31rem] overflow-hidden rounded-[1.7rem] bg-[#fbfaf7]">
        <div className="flex h-7 items-center justify-between px-5 pt-1 font-mono text-[0.55rem] text-ink-900">
          <span>09:41</span>
          <span className="h-4 w-16 rounded-full bg-ink-950" aria-hidden="true" />
          <span>5G</span>
        </div>
        {children}
      </div>
    </div>
  );
}

function MobileHeader({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="flex items-center justify-between bg-ink-900 px-4 py-2.5 text-white">
      <div>
        <p className="text-[0.55rem] font-bold tracking-[0.08em]" style={{ fontStretch: '115%' }}>
          CANARES <span className="font-mono font-medium text-signal">ERP</span>
        </p>
        <p className="mt-0.5 text-[0.78rem] font-semibold">{title}</p>
        {sub && <p className="font-mono text-[0.5rem] text-steel-400">{sub}</p>}
      </div>
      <Bell className="size-4 text-steel-300" aria-hidden="true" />
    </div>
  );
}

export function MobileLiveBoard() {
  const cards = [
    { name: 'Sales', chips: [['Confirmed', 9], ['In production', 14], ['Dispatched', 22]] },
    { name: 'Purchase', chips: [['Approval', 4], ['Sent', 9], ['Confirmed', 14]] },
    { name: 'Production', chips: [['Assembly', 8], ['Testing', 3], ['Finished', 12]] },
    { name: 'Quality', chips: [['Pending', 6], ['Rework', 3]] },
  ] as const;
  return (
    <div>
      <MobileHeader title="Live board" sub="Acting as: Plant Head" />
      <div className="no-scrollbar flex gap-3 overflow-hidden border-b border-ink-900/10 px-4 py-2 text-[0.58rem] text-steel-500">
        <span className="font-semibold text-ink-950 underline decoration-signal decoration-2 underline-offset-4">Sales</span>
        <span>Purchase</span>
        <span>Production</span>
        <span>Stock</span>
        <span>Admin</span>
      </div>
      <div className="space-y-2 p-3">
        {cards.map((c) => (
          <div key={c.name} className="rounded-md border border-ink-900/[0.08] bg-white p-2.5">
            <div className="mb-1.5 flex items-center justify-between">
              <p className="text-[0.68rem] font-semibold text-ink-900">{c.name}</p>
              <span className="rounded-[2px] bg-signal px-1.5 py-0.5 text-[0.52rem] font-semibold text-ink-950">+ New</span>
            </div>
            <div className="flex flex-wrap gap-1">
              {c.chips.map(([l, n]) => (
                <span key={l} className="rounded-full border border-ink-900/12 px-1.5 py-[0.12rem] text-[0.54rem] text-ink-700">
                  {l} <span className="font-mono font-medium text-ink-950">{n}</span>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MobileApproval() {
  return (
    <div className="flex h-full flex-col">
      <MobileHeader title="Approval request" sub="Purchase · Level 2" />
      <div className="space-y-3 p-4">
        <div className="rounded-md border border-ink-900/[0.08] bg-white p-3">
          <p className="font-mono text-[0.6rem] text-steel-500">PO-2423</p>
          <p className="mt-0.5 text-[0.85rem] font-semibold text-ink-950">Supplier B</p>
          <dl className="mt-3 space-y-1.5 text-[0.62rem]">
            {[
              ['Item', 'CT-200/5 current transformer'],
              ['Qty × rate', '60 × ₹ 4,700'],
              ['GST 18%', '₹ 50,760'],
              ['Total', '₹ 3,32,760'],
              ['Raised by', 'Hourly procurement run'],
              ['Level 1', 'Approved · Purchase Manager'],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-2">
                <dt className="text-steel-500">{k}</dt>
                <dd className="text-right text-ink-900">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <span className="flex items-center justify-center gap-1 rounded-md border border-ink-900/20 py-2 text-[0.65rem] font-semibold text-ink-900">
            <X className="size-3" aria-hidden="true" /> Send back
          </span>
          <span className="flex items-center justify-center gap-1 rounded-md bg-ink-900 py-2 text-[0.65rem] font-semibold text-white">
            <Check className="size-3 text-signal" aria-hidden="true" /> Approve
          </span>
        </div>
        <p className="text-center font-mono text-[0.52rem] text-steel-500">Approver notified by email · decision recorded</p>
      </div>
    </div>
  );
}

export function MobileAttendance() {
  return (
    <div className="flex h-full flex-col">
      <MobileHeader title="Attendance" sub="HR application · single sign-on" />
      <div className="p-4">
        <div className="relative h-32 overflow-hidden rounded-md bg-[#e7ecef]">
          <svg viewBox="0 0 200 110" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <path d="M0 70 L60 62 L110 80 L200 66" stroke="#c9d2d8" strokeWidth="6" fill="none" />
            <path d="M70 0 L80 110" stroke="#c9d2d8" strokeWidth="5" fill="none" />
            <rect x="96" y="22" width="56" height="30" fill="#d6dde2" stroke="#b9c3ca" />
            <text x="124" y="41" textAnchor="middle" fontSize="7" fill="#5f6e7b" fontFamily="monospace">
              PLANT 1
            </text>
            <circle cx="118" cy="56" r="16" fill="#f2581b" opacity="0.15" />
          </svg>
          <MapPin className="absolute left-[56%] top-[42%] size-5 -translate-x-1/2 -translate-y-full fill-signal text-ink-950" aria-hidden="true" />
        </div>
        <p className="mt-3 text-[0.62rem] text-steel-500">Location detected</p>
        <p className="text-[0.8rem] font-semibold text-ink-950">Plant 1 · Main gate</p>
        <span className="mt-4 flex w-full items-center justify-center rounded-md bg-signal py-2.5 text-[0.72rem] font-semibold text-ink-950">Check in · 07:52</span>
        <div className="mt-4 space-y-1.5">
          {[
            ['Leave balance', '9 days'],
            ['Salary advance', 'Approved'],
            ['This month', '18 / 19 days'],
          ].map(([k, v]) => (
            <div key={k} className="flex items-center justify-between rounded-md border border-ink-900/[0.08] bg-white px-2.5 py-2 text-[0.6rem]">
              <span className="text-steel-500">{k}</span>
              <span className="flex items-center gap-1 text-ink-900">
                {v} <ChevronRight className="size-3 text-steel-400" aria-hidden="true" />
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function MobileVisit() {
  return (
    <div className="flex h-full flex-col">
      <MobileHeader title="Visit report" sub="Field sales" />
      <div className="space-y-2.5 p-4 text-[0.62rem]">
        {[
          ['Customer', 'Customer N'],
          ['Purpose', 'Demo of revised panel layout'],
          ['Outcome', 'Quotation requested'],
          ['Next step', 'Follow-up on Friday'],
        ].map(([k, v]) => (
          <div key={k} className="rounded-md border border-ink-900/[0.08] bg-white px-2.5 py-2">
            <p className="font-mono text-[0.5rem] uppercase tracking-[0.06em] text-steel-500">{k}</p>
            <p className="text-ink-900">{v}</p>
          </div>
        ))}
        <div className="rounded-md border border-ink-900/[0.08] bg-white px-2.5 py-2">
          <p className="font-mono text-[0.5rem] uppercase tracking-[0.06em] text-steel-500">Expense claim</p>
          <div className="mt-1 flex justify-between text-ink-900">
            <span>Travel · 64 km</span>
            <span className="font-mono">₹ 1,240</span>
          </div>
        </div>
        <span className="flex w-full items-center justify-center rounded-md bg-ink-900 py-2.5 text-[0.7rem] font-semibold text-white">Submit for approval</span>
      </div>
    </div>
  );
}
