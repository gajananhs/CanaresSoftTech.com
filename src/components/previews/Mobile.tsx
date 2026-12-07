import type { ReactNode } from 'react';
import { Bell, Check, ChevronRight, MapPin, Plus, X } from 'lucide-react';
import { Logo } from '../ui/Logo';
import { cn } from '../../lib/cn';

export function PhoneFrame({ children, label, className }: { children: ReactNode; label: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={`Mobile interface preview: ${label}`}
      className={cn(
        'relative w-[15.5rem] shrink-0 rounded-[2.1rem] border border-line-strong bg-ivory p-[0.42rem] shadow-pop sm:shadow-float',
        className,
      )}
    >
      <div className="relative h-[31rem] overflow-hidden rounded-[1.7rem] border border-line bg-canvas">
        <div className="flex h-7 items-center justify-between bg-white px-5 pt-1 font-mono text-[0.55rem] font-medium text-ink-900">
          <span>09:41</span>
          <span className="h-4 w-16 rounded-full bg-ink-900" aria-hidden="true" />
          <span>5G</span>
        </div>
        {children}
      </div>
    </div>
  );
}

function MobileHeader({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="flex items-start justify-between border-b border-line bg-white px-4 pb-2.5 pt-2">
      <div>
        <Logo className="[zoom:0.5]" />
        <p className="mt-1.5 text-[0.8rem] font-semibold tracking-tight text-ink-950">{title}</p>
        {sub && <p className="mt-0.5 font-mono text-[0.5rem] text-steel-500">{sub}</p>}
      </div>
      <span className="relative mt-0.5">
        <Bell className="size-4 text-steel-500" aria-hidden="true" />
        <span className="absolute -right-0.5 -top-0.5 size-1.5 rounded-full bg-signal ring-2 ring-white" />
      </span>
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
      <div className="no-scrollbar flex gap-3 overflow-hidden border-b border-line bg-white px-4 py-2 text-[0.58rem] text-steel-500">
        <span className="font-semibold text-ink-950 underline decoration-signal decoration-2 underline-offset-4">Sales</span>
        <span>Purchase</span>
        <span>Production</span>
        <span>Stock</span>
        <span>Admin</span>
      </div>
      <div className="space-y-2 p-3">
        {cards.map((c) => (
          <div key={c.name} className="rounded-[8px] border border-line bg-white p-2.5 shadow-[0_1px_2px_rgb(23_33_43/0.04)]">
            <div className="mb-1.5 flex items-center justify-between">
              <p className="text-[0.68rem] font-semibold text-ink-900">{c.name}</p>
              <span className="inline-flex items-center gap-0.5 rounded-[4px] bg-signal-600 px-1.5 py-0.5 text-[0.52rem] font-semibold text-white">
                <Plus className="size-2.5" aria-hidden="true" strokeWidth={2.6} />
                New
              </span>
            </div>
            <div className="flex flex-wrap gap-1">
              {c.chips.map(([l, n]) => (
                <span key={l} className="rounded-full border border-line px-1.5 py-[0.12rem] text-[0.54rem] text-ink-700">
                  {l} <span className="font-mono font-medium tabular text-ink-950">{n}</span>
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
        <div className="rounded-[8px] border border-line bg-white p-3 shadow-[0_1px_2px_rgb(23_33_43/0.04)]">
          <p className="font-mono text-[0.6rem] text-steel-500">PO-2423</p>
          <p className="mt-0.5 text-[0.85rem] font-semibold text-ink-950">Supplier B</p>
          <dl className="mt-3 divide-y divide-line border-t border-line text-[0.62rem]">
            {[
              ['Item', 'CT-200/5 current transformer'],
              ['Qty × rate', '60 × ₹ 4,700'],
              ['GST 18%', '₹ 50,760'],
              ['Total', '₹ 3,32,760'],
              ['Raised by', 'Hourly procurement run'],
              ['Level 1', 'Approved · Purchase Manager'],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-2 py-[0.32rem]">
                <dt className="text-steel-500">{k}</dt>
                <dd className={cn('text-right tabular', k === 'Total' ? 'font-semibold text-ink-950' : 'text-ink-900')}>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <span className="flex items-center justify-center gap-1 rounded-[6px] border border-line-strong bg-white py-2 text-[0.65rem] font-semibold text-ink-900">
            <X className="size-3" aria-hidden="true" /> Send back
          </span>
          <span className="flex items-center justify-center gap-1 rounded-[6px] bg-signal-600 py-2 text-[0.65rem] font-semibold text-white shadow-[0_1px_2px_rgb(23_33_43/0.12)]">
            <Check className="size-3" aria-hidden="true" strokeWidth={2.6} /> Approve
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
        <div className="relative h-32 overflow-hidden rounded-[8px] border border-line bg-mist">
          <svg viewBox="0 0 200 110" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <path d="M0 70 L60 62 L110 80 L200 66" stroke="#ffffff" strokeWidth="6" fill="none" />
            <path d="M70 0 L80 110" stroke="#ffffff" strokeWidth="5" fill="none" />
            <rect x="94" y="22" width="62" height="30" rx="2" fill="#ffffff" stroke="#c7d0d8" />
            <text x="140" y="40" textAnchor="middle" fontSize="6.5" fill="#526170" fontFamily="monospace">
              PLANT 1
            </text>
            <circle cx="118" cy="56" r="16" fill="#f05a28" opacity="0.14" />
          </svg>
          <MapPin className="absolute left-[56%] top-[42%] size-5 -translate-x-1/2 -translate-y-full fill-signal text-signal-700" aria-hidden="true" />
        </div>
        <p className="mt-3 text-[0.62rem] text-steel-500">Location detected</p>
        <p className="text-[0.8rem] font-semibold text-ink-950">Plant 1 · Main gate</p>
        <span className="mt-4 flex w-full items-center justify-center rounded-[6px] bg-signal-600 py-2.5 text-[0.72rem] font-semibold text-white shadow-[0_1px_2px_rgb(23_33_43/0.12)]">Check in · 07:52</span>
        <div className="mt-4 space-y-1.5">
          {[
            ['Leave balance', '9 days'],
            ['Salary advance', 'Approved'],
            ['This month', '18 / 19 days'],
          ].map(([k, v]) => (
            <div key={k} className="flex items-center justify-between rounded-[6px] border border-line bg-white px-2.5 py-2 text-[0.6rem]">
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
          <div key={k} className="rounded-[6px] border border-line bg-white px-2.5 py-2">
            <p className="font-mono text-[0.5rem] uppercase tracking-[0.06em] text-steel-500">{k}</p>
            <p className="text-ink-900">{v}</p>
          </div>
        ))}
        <div className="rounded-[6px] border border-line bg-white px-2.5 py-2">
          <p className="font-mono text-[0.5rem] uppercase tracking-[0.06em] text-steel-500">Expense claim</p>
          <div className="mt-1 flex justify-between text-ink-900">
            <span>Travel · 64 km</span>
            <span className="font-mono tabular">₹ 1,240</span>
          </div>
        </div>
        <span className="flex w-full items-center justify-center rounded-[6px] bg-signal-600 py-2.5 text-[0.7rem] font-semibold text-white shadow-[0_1px_2px_rgb(23_33_43/0.12)]">Submit for approval</span>
      </div>
    </div>
  );
}
