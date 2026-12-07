/**
 * Recreated CANARES ERP screens with sample data (masked names, as in the product demo).
 * These are interface previews, not screenshots — see README.md → "Assets to replace".
 */
import { Plus } from 'lucide-react';
import type { ModuleScreen } from '../../content/modules';
import { StatusPill, toneFor } from '../ui/StatusPill';
import { cn } from '../../lib/cn';

export function StageChips({ chips, active }: { chips: ModuleScreen['chips']; active?: number }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {chips.map((c, i) => (
        <span
          key={c.label}
          className={cn(
            'inline-flex items-center gap-1.5 rounded-full border px-2 py-[0.2rem] text-[0.62rem]',
            i === active ? 'border-ink-900 bg-ink-900 text-white' : 'border-ink-900/12 bg-white text-ink-700',
          )}
        >
          {c.label}
          <span className={cn('font-mono text-[0.6rem] font-medium', i === active ? 'text-signal' : 'text-ink-900')}>{c.count}</span>
        </span>
      ))}
    </div>
  );
}

export function DataTable({ screen, dense = false }: { screen: ModuleScreen; dense?: boolean }) {
  return (
    <div className="overflow-hidden rounded-[3px] border border-ink-900/[0.08] bg-white">
      <table className="w-full table-fixed border-collapse text-left">
        <thead>
          <tr className="border-b border-ink-900/[0.08] bg-[#f6f4f0]">
            {screen.columns.map((col) => (
              <th key={col} scope="col" className="truncate px-2.5 py-1.5 font-mono text-[0.56rem] font-medium uppercase tracking-[0.06em] text-steel-500">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {screen.rows.map((row, r) => (
            <tr key={r} className="border-b border-ink-900/[0.05] last:border-0">
              {row.map((cell, c) => (
                <td key={c} className={cn('truncate px-2.5 text-[0.66rem] text-ink-800', dense ? 'py-1.5' : 'py-2', c === 0 && 'font-mono text-[0.62rem] text-ink-950')}>
                  {screen.statusColumn === c ? <StatusPill tone={toneFor(cell)}>{cell}</StatusPill> : cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** A module list screen: stage chips, "+ New", search and a table. */
export function ModuleScreenView({ screen, activeChip = 0 }: { screen: ModuleScreen; activeChip?: number }) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <StageChips chips={screen.chips} active={activeChip} />
        <span className="inline-flex items-center gap-1 rounded-[3px] bg-signal px-2 py-1 text-[0.62rem] font-semibold text-ink-950">
          <Plus className="size-3" aria-hidden="true" /> New
        </span>
      </div>
      <DataTable screen={screen} />
    </div>
  );
}

/* ─── CEO dashboard ──────────────────────────────────────────────────────── */

const ceoTiles = [
  { label: 'Open sales orders', value: '48', note: '14 due this week' },
  { label: 'Orders at risk', value: '6', note: '2 past promised date', tone: 'warn' as const },
  { label: 'Work orders in progress', value: '28', note: 'across 6 stages' },
  { label: 'Approvals waiting', value: '4', note: 'purchase orders' },
];

const stageMix = [
  { label: 'Confirmed', value: 9, color: 'bg-info' },
  { label: 'In production', value: 14, color: 'bg-warn' },
  { label: 'Ready to dispatch', value: 3, color: 'bg-flux-600' },
  { label: 'Dispatched (month)', value: 22, color: 'bg-ok' },
];

const production7d = [
  { day: 'Tue', planned: 18, done: 17 },
  { day: 'Wed', planned: 20, done: 19 },
  { day: 'Thu', planned: 16, done: 16 },
  { day: 'Fri', planned: 22, done: 18 },
  { day: 'Sat', planned: 14, done: 14 },
  { day: 'Mon', planned: 20, done: 21 },
  { day: 'Today', planned: 19, done: 9 },
];

export function CeoDashboardView() {
  const total = stageMix.reduce((s, x) => s + x.value, 0);
  const max = Math.max(...production7d.map((d) => d.planned));
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        {ceoTiles.map((t) => (
          <div key={t.label} className="rounded-[3px] border border-ink-900/[0.08] bg-white p-2.5">
            <p className="truncate font-mono text-[0.55rem] uppercase tracking-[0.06em] text-steel-500">{t.label}</p>
            <p className={cn('mt-1 text-[1.35rem] font-semibold leading-none tracking-tight tabular', t.tone === 'warn' ? 'text-[#a86f00]' : 'text-ink-950')}>{t.value}</p>
            <p className="mt-1 truncate text-[0.6rem] text-steel-500">{t.note}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-2 lg:grid-cols-5">
        <div className="rounded-[3px] border border-ink-900/[0.08] bg-white p-3 lg:col-span-3">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-[0.66rem] font-semibold text-ink-900">Work orders — planned vs completed</p>
            <span className="flex items-center gap-2 font-mono text-[0.55rem] text-steel-500">
              <span className="inline-flex items-center gap-1">
                <span className="size-1.5 rounded-full bg-steel-300" />
                Planned
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="size-1.5 rounded-full bg-ink-900" />
                Completed
              </span>
            </span>
          </div>
          <div className="flex h-24 items-end gap-2">
            {production7d.map((d) => (
              <div key={d.day} className="flex flex-1 flex-col items-center gap-1">
                <div className="flex h-20 w-full items-end justify-center gap-[2px]">
                  <div className="w-1/3 rounded-t-[1px] bg-steel-200" style={{ height: `${(d.planned / max) * 100}%` }} />
                  <div className={cn('w-1/3 rounded-t-[1px]', d.day === 'Today' ? 'bg-signal' : 'bg-ink-900')} style={{ height: `${(d.done / max) * 100}%` }} />
                </div>
                <span className="font-mono text-[0.52rem] text-steel-500">{d.day}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[3px] border border-ink-900/[0.08] bg-white p-3 lg:col-span-2">
          <p className="mb-2 text-[0.66rem] font-semibold text-ink-900">Sales orders by stage</p>
          <div className="flex h-2 overflow-hidden rounded-full">
            {stageMix.map((s) => (
              <div key={s.label} className={s.color} style={{ width: `${(s.value / total) * 100}%` }} />
            ))}
          </div>
          <ul className="mt-3 space-y-1.5">
            {stageMix.map((s) => (
              <li key={s.label} className="flex items-center justify-between text-[0.62rem] text-ink-700">
                <span className="flex items-center gap-1.5">
                  <span className={cn('size-1.5 rounded-full', s.color)} />
                  {s.label}
                </span>
                <span className="font-mono tabular text-ink-950">{s.value}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="grid gap-2 lg:grid-cols-2">
        <DataTable
          dense
          screen={{
            title: 'Delivery watch',
            chips: [],
            columns: ['Order', 'Customer', 'Promised', 'Status'],
            rows: [
              ['SO-1172', 'Customer A', '08 Dec', 'Late'],
              ['SO-1179', 'Customer K', '10 Dec', 'At risk'],
              ['SO-1184', 'Customer C', '12 Dec', 'On track'],
            ],
            statusColumn: 3,
          }}
        />
        <DataTable
          dense
          screen={{
            title: 'Department reports',
            chips: [],
            columns: ['Department', 'Report', 'Blockers', 'Status'],
            rows: [
              ['Production', 'DR-0418', '1', 'Submitted'],
              ['Purchase', 'DR-0417', '0', 'Reviewed'],
              ['Quality', 'DR-0416', '1', 'Submitted'],
            ],
            statusColumn: 3,
          }}
        />
      </div>
    </div>
  );
}

/* ─── On-time delivery board ─────────────────────────────────────────────── */

const otdRows = [
  { so: 'SO-1172', customer: 'Customer A', item: 'Control panel CP-40 × 2', due: '08 Dec', stage: 4, status: 'Late' },
  { so: 'SO-1179', customer: 'Customer K', item: 'Distribution board DB-12 × 10', due: '10 Dec', stage: 3, status: 'At risk' },
  { so: 'SO-1184', customer: 'Customer C', item: 'Enclosure EN-600 × 6', due: '12 Dec', stage: 5, status: 'On track' },
  { so: 'SO-1188', customer: 'Customer R', item: 'Harness WH-18 × 40', due: '15 Dec', stage: 2, status: 'On track' },
  { so: 'SO-1190', customer: 'Customer M', item: 'Control panel CP-20 × 3', due: '18 Dec', stage: 1, status: 'On track' },
];
const otdStages = ['Confirmed', 'Material', 'Assembly', 'Testing', 'QC', 'Packed', 'Dispatched'];

export function OtdBoardView() {
  return (
    <div className="relative overflow-x-auto">
      <div className="min-w-[34rem] overflow-hidden rounded-[3px] border border-ink-900/[0.08] bg-white">
        <div className="grid grid-cols-[5.5rem_1fr_3.5rem_9rem_4.5rem] items-center gap-2 border-b border-ink-900/[0.08] bg-[#f6f4f0] px-2.5 py-1.5 font-mono text-[0.55rem] uppercase tracking-[0.06em] text-steel-500">
          <span>Order</span>
          <span>Item</span>
          <span>Due</span>
          <span>Progress</span>
          <span>Status</span>
        </div>
        {otdRows.map((r) => (
          <div key={r.so} className="grid grid-cols-[5.5rem_1fr_3.5rem_9rem_4.5rem] items-center gap-2 border-b border-ink-900/[0.05] px-2.5 py-2 last:border-0">
            <span className="font-mono text-[0.62rem] text-ink-950">{r.so}</span>
            <span className="truncate text-[0.64rem] text-ink-800">
              {r.item} <span className="text-steel-500">· {r.customer}</span>
            </span>
            <span className="font-mono text-[0.6rem] text-ink-700">{r.due}</span>
            <span className="flex gap-[2px]" aria-hidden="true">
              {otdStages.map((s, i) => (
                <span
                  key={s}
                  className={cn('h-1.5 flex-1 rounded-[1px]', i < r.stage ? (r.status === 'Late' ? 'bg-alert' : r.status === 'At risk' ? 'bg-warn' : 'bg-ok') : i === r.stage ? 'bg-ink-900' : 'bg-steel-100')}
                />
              ))}
            </span>
            <StatusPill tone={toneFor(r.status)}>{r.status}</StatusPill>
          </div>
        ))}
      </div>
      <p className="mt-2 font-mono text-[0.55rem] text-steel-500">Stages: {otdStages.join(' → ')}</p>
    </div>
  );
}

/* ─── Daily production meeting ───────────────────────────────────────────── */

const meetingCols = [
  { stage: 'Material', items: ['WO-3325 · Harness WH-18', 'WO-3327 · CP-20'] },
  { stage: 'Assembly', items: ['WO-3321 · CP-40', 'WO-3322 · DB-12', 'WO-3324 · EN-600'] },
  { stage: 'Wiring', items: ['WO-3319 · CP-40'] },
  { stage: 'Testing', items: ['WO-3318 · DB-12'] },
  { stage: 'Finished', items: ['WO-3316 · EN-600', 'WO-3314 · WH-18'] },
];

export function ProductionMeetingView() {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-2">
        {[
          { k: 'Planned today', v: '19' },
          { k: 'Completed yesterday', v: '21' },
          { k: 'Blocked', v: '2' },
        ].map((t) => (
          <div key={t.k} className="rounded-[3px] border border-ink-900/[0.08] bg-white p-2">
            <p className="truncate font-mono text-[0.55rem] uppercase tracking-[0.06em] text-steel-500">{t.k}</p>
            <p className="mt-0.5 text-lg font-semibold tabular text-ink-950">{t.v}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-5 gap-1.5">
        {meetingCols.map((col) => (
          <div key={col.stage} className="min-w-0 rounded-[3px] bg-[#efece6] p-1.5">
            <p className="mb-1.5 flex items-center justify-between font-mono text-[0.55rem] uppercase tracking-[0.04em] text-steel-500">
              <span className="truncate">{col.stage}</span>
              <span className="text-ink-900">{col.items.length}</span>
            </p>
            <div className="space-y-1">
              {col.items.map((it) => (
                <div key={it} className="truncate rounded-[2px] border border-ink-900/[0.06] bg-white px-1.5 py-1 text-[0.58rem] text-ink-800">
                  {it}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="rounded-[3px] border border-alert/25 bg-alert-soft/60 px-2.5 py-1.5 text-[0.62rem] text-[#8f2a24]">
        Blocked: WO-3322 waiting on CT-200/5 (PO-2421 confirmed, due tomorrow) · WO-3319 rework after QC-5519
      </div>
    </div>
  );
}

/* ─── Daily department reports ───────────────────────────────────────────── */

const reports = [
  { dept: 'Production', summary: '21 work orders completed; WO-3322 blocked on CT-200/5.', status: 'Submitted' },
  { dept: 'Purchase', summary: '3 indents raised by the hourly run; 2 POs confirmed via WhatsApp.', status: 'Reviewed' },
  { dept: 'Quality', summary: '31 inspections passed; NCR-0442 raised on incoming lot.', status: 'Submitted' },
  { dept: 'Dispatch', summary: '5 packing slips generated; 4 dispatches, 1 awaiting permission.', status: 'Reviewed' },
  { dept: 'Stores', summary: '2 transfers; MCB-32A below reorder level.', status: 'Draft' },
];

export function DepartmentReportsView() {
  return (
    <div className="space-y-1.5">
      {reports.map((r) => (
        <div key={r.dept} className="flex items-start gap-3 rounded-[3px] border border-ink-900/[0.08] bg-white px-2.5 py-2">
          <span className="w-20 shrink-0 font-mono text-[0.6rem] uppercase tracking-[0.04em] text-steel-500">{r.dept}</span>
          <span className="min-w-0 flex-1 text-[0.64rem] leading-snug text-ink-800">{r.summary}</span>
          <StatusPill tone={r.status === 'Draft' ? 'neutral' : r.status === 'Reviewed' ? 'ok' : 'info'}>{r.status}</StatusPill>
        </div>
      ))}
      <p className="pt-1 font-mono text-[0.55rem] text-steel-500">Activity counts filled from each module · summary, blockers and plan added by the department</p>
    </div>
  );
}

/* ─── Sales order stage tracker ──────────────────────────────────────────── */

export function SalesOrderView() {
  const stages = ['Draft', 'Confirmed', 'In production', 'Dispatched'];
  const next = ['Purchase req.', 'Work order', 'Proforma', 'Tax invoice', 'Challan', 'Dispatch'];
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-1">
        {stages.map((s, i) => (
          <div key={s} className="flex flex-1 items-center gap-1">
            <span className={cn('flex size-4 shrink-0 items-center justify-center rounded-full font-mono text-[0.5rem]', i <= 2 ? 'bg-ink-900 text-white' : 'bg-steel-100 text-steel-500')}>
              {i + 1}
            </span>
            <span className={cn('truncate text-[0.6rem]', i === 2 ? 'font-semibold text-ink-950' : 'text-steel-500')}>{s}</span>
            {i < stages.length - 1 && <span className={cn('h-px flex-1', i < 2 ? 'bg-ink-900' : 'bg-steel-200')} />}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-x-3 gap-y-2 rounded-[3px] border border-ink-900/[0.08] bg-white p-2.5 text-[0.62rem]">
        {[
          ['Customer', 'Customer C'],
          ['Customer PO', 'PO/7781 · 02 Dec'],
          ['Part no. (customer)', 'C-PNL-40-R4'],
          ['Currency', 'INR'],
          ['Delivery', '12 Dec · Ex-works'],
          ['Payment', '30% advance · 30 days'],
        ].map(([k, v]) => (
          <div key={k} className="min-w-0">
            <p className="font-mono text-[0.52rem] uppercase tracking-[0.06em] text-steel-500">{k}</p>
            <p className="truncate text-ink-900">{v}</p>
          </div>
        ))}
      </div>
      <div>
        <p className="mb-1.5 font-mono text-[0.55rem] uppercase tracking-[0.06em] text-steel-500">Next steps</p>
        <div className="flex flex-wrap gap-1.5">
          {next.map((n) => (
            <span key={n} className="rounded-[3px] border border-ink-900/15 bg-white px-2 py-1 text-[0.6rem] text-ink-800">
              + {n}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Home live board ────────────────────────────────────────────────────── */

const boardCards = [
  { name: 'Sales orders', chips: [['Draft', 3], ['Confirmed', 9], ['In production', 14], ['Dispatched', 22]] },
  { name: 'Purchase orders', chips: [['Approval', 4], ['Sent', 9], ['Confirmed', 14], ['Received', 31]] },
  { name: 'Work orders', chips: [['Material', 5], ['Assembly', 8], ['Testing', 3], ['Finished', 12]] },
  { name: 'Inspections', chips: [['Pending', 6], ['Passed', 31], ['Rework', 3], ['Rejected', 1]] },
] as const;

export function LiveBoardView({ columns = 2 }: { columns?: 1 | 2 }) {
  return (
    <div className={cn('grid gap-2', columns === 2 ? 'sm:grid-cols-2' : 'grid-cols-1')}>
      {boardCards.map((card) => (
        <div key={card.name} className="rounded-[3px] border border-ink-900/[0.08] bg-white p-2.5">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-[0.66rem] font-semibold text-ink-900">{card.name}</p>
            <span className="rounded-[2px] bg-signal px-1.5 py-0.5 text-[0.55rem] font-semibold text-ink-950">+ New</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {card.chips.map(([label, n]) => (
              <span key={label} className="inline-flex items-center gap-1 rounded-full border border-ink-900/12 px-1.5 py-[0.15rem] text-[0.56rem] text-ink-700">
                {label} <span className="font-mono font-medium text-ink-950">{n}</span>
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
