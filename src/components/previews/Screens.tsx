/**
 * Recreated CANARES Factoryx screens with sample data (masked names, as in the product demo).
 * These are interface previews, not screenshots — see README.md → "Assets to replace".
 */
import { AlertTriangle, Check, Plus, Search, SlidersHorizontal } from 'lucide-react';
import type { ModuleScreen, Tone } from '../../content/modules';
import { StatusPill, toneFor } from '../ui/StatusPill';
import { cn } from '../../lib/cn';

/** Status dot colours for stage chips (the chip label always carries the meaning). */
const toneDot: Record<Tone, string> = {
  ok: 'bg-ok',
  warn: 'bg-warn',
  alert: 'bg-alert',
  info: 'bg-blue',
  neutral: 'bg-steel-400',
};

/** Shared card treatment for panels inside the previews. */
const card = 'rounded-[6px] border border-line bg-white shadow-[0_1px_2px_rgb(23_33_43/0.04)]';
const monoLabel = 'font-mono text-[0.55rem] font-medium uppercase tracking-[0.06em] text-steel-500';

export function StageChips({ chips, active }: { chips: ModuleScreen['chips']; active?: number }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {chips.map((c, i) => {
        const on = i === active;
        return (
          <span
            key={c.label}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full border px-2 py-[0.22rem] text-[0.62rem]',
              on ? 'border-signal/50 bg-signal-soft font-medium text-ink-950' : 'border-line bg-white text-ink-700',
            )}
          >
            {c.tone && <span aria-hidden="true" className={cn('size-1.5 rounded-full', toneDot[c.tone])} />}
            {c.label}
            <span className={cn('font-mono text-[0.6rem] font-medium tabular', on ? 'text-signal-700' : 'text-ink-950')}>{c.count}</span>
          </span>
        );
      })}
    </div>
  );
}

const numericCell = /^[₹\d][\d,.\s%]*$/;
/** Document numbers and item codes (SO-1172, DR-0418, MCB-32A…) are set in mono. */
const codeCell = /^[A-Z][A-Z0-9]*[-/][A-Z0-9]/;

export function DataTable({ screen, dense = false, showTitle = false }: { screen: ModuleScreen; dense?: boolean; /** Show the table title as a small panel header. */ showTitle?: boolean }) {
  const numeric = screen.columns.map((_, c) => screen.rows.length > 0 && screen.rows.every((row) => numericCell.test(row[c] ?? '')));
  // Size columns by an estimate of their widest content in px: mono headers and codes run wider than
  // sans text, and status pills need room for their dot and padding. 20px covers the cell padding.
  const cellPx = (cell: string, c: number) => {
    if (c === screen.statusColumn) return cell.length * 6.5 + 27;
    if (numeric[c] || (c === 0 && codeCell.test(cell))) return cell.length * 6;
    return [...cell].reduce((w, ch) => w + (/[A-Z0-9]/.test(ch) ? 6.6 : 5.4), 0);
  };
  const weights = screen.columns.map((col, c) => 20 + Math.max(30, col.length * 5.9, ...screen.rows.map((row) => cellPx(row[c] ?? '', c))));
  const totalWeight = weights.reduce((sum, w) => sum + w, 0);
  return (
    <div className={cn('overflow-hidden', card)}>
      {showTitle && (
        <p className="border-b border-line px-3 py-2 text-[0.66rem] font-semibold text-ink-900">{screen.title}</p>
      )}
      <table className="w-full table-fixed border-collapse text-left">
        <colgroup>
          {screen.columns.map((col, c) => (
            <col key={col} style={{ width: `${((weights[c] / totalWeight) * 100).toFixed(2)}%` }} />
          ))}
        </colgroup>
        <thead>
          <tr className="border-b border-line bg-ivory">
            {screen.columns.map((col, c) => (
              <th key={col} scope="col" className={cn('truncate px-2 py-[0.45rem] sm:px-2.5', monoLabel, numeric[c] && 'text-right')}>
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {screen.rows.map((row, r) => (
            <tr key={r} className="border-b border-line last:border-0">
              {row.map((cell, c) => (
                <td
                  key={c}
                  className={cn(
                    'truncate px-2 text-[0.66rem] text-ink-800 sm:px-2.5',
                    dense ? 'py-[0.45rem]' : 'py-[0.6rem]',
                    c === 0 && 'font-medium text-ink-950',
                    c === 0 && codeCell.test(cell) && 'font-mono text-[0.62rem]',
                    numeric[c] && 'text-right font-mono text-[0.62rem] tabular text-ink-900',
                  )}
                >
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
        <span className="flex items-center gap-1.5">
          <span className="flex size-[1.55rem] items-center justify-center rounded-[4px] border border-line bg-white text-steel-500">
            <Search className="size-3" aria-hidden="true" />
          </span>
          <span className="flex size-[1.55rem] items-center justify-center rounded-[4px] border border-line bg-white text-steel-500">
            <SlidersHorizontal className="size-3" aria-hidden="true" />
          </span>
          <span className="inline-flex h-[1.55rem] items-center gap-1 rounded-[4px] bg-signal-600 px-2.5 text-[0.62rem] font-semibold text-white shadow-[0_1px_2px_rgb(23_33_43/0.12)]">
            <Plus className="size-3" aria-hidden="true" strokeWidth={2.4} /> New
          </span>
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

/** Categorical colours for the stage mix: steel → blue for flow, orange highlights the stage needing action. */
const stageMix = [
  { label: 'Confirmed', value: 9, color: 'bg-blue-400' },
  { label: 'In production', value: 14, color: 'bg-blue' },
  { label: 'Ready to dispatch', value: 3, color: 'bg-signal' },
  { label: 'Dispatched (month)', value: 22, color: 'bg-ink-700' },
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
  const max = Math.max(...production7d.map((d) => Math.max(d.planned, d.done)));
  return (
    <div className="space-y-2.5">
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {ceoTiles.map((t) => (
          <div key={t.label} className={cn(card, 'relative px-2.5 py-3')}>
            <p className={cn('flex items-center gap-1.5 truncate', monoLabel, 'tracking-[0.04em]')}>
              {t.tone === 'warn' && <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-warn" />}
              <span className="truncate">{t.label}</span>
            </p>
            <p className={cn('mt-1.5 text-[1.4rem] font-semibold leading-none tracking-tight tabular', t.tone === 'warn' ? 'text-[#845700]' : 'text-ink-950')}>{t.value}</p>
            <p className="mt-1.5 truncate text-[0.6rem] text-steel-500">{t.note}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-2.5 lg:grid-cols-5">
        <div className={cn(card, 'p-3 lg:col-span-3')}>
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <p className="truncate text-[0.66rem] font-semibold text-ink-900">Work orders — planned vs completed</p>
            <span className="flex shrink-0 items-center gap-2.5 font-mono text-[0.55rem] text-steel-500">
              <span className="inline-flex items-center gap-1">
                <span className="size-2 rounded-[2px] border border-steel-400 bg-steel-100" />
                Planned
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="size-2 rounded-[2px] bg-blue" />
                Completed
              </span>
            </span>
          </div>
          <div className="relative">
            {/* Gridlines */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 flex h-20 flex-col justify-between">
              {[0, 1, 2, 3].map((g) => (
                <span key={g} className={cn('h-px w-full', g === 3 ? 'bg-line-strong' : 'bg-line')} />
              ))}
            </div>
            <div className="relative flex items-end gap-2">
              {production7d.map((d) => {
                const today = d.day === 'Today';
                return (
                  <div key={d.day} className="flex flex-1 flex-col items-center gap-1">
                    <div className="flex h-20 w-full items-end justify-center gap-[3px]">
                      <div className="w-[30%] max-w-3 rounded-t-[2px] border border-b-0 border-steel-400 bg-steel-100" style={{ height: `${(d.planned / max) * 100}%` }} />
                      <div className={cn('w-[30%] max-w-3 rounded-t-[2px]', today ? 'bg-signal' : 'bg-blue')} style={{ height: `${(d.done / max) * 100}%` }} />
                    </div>
                    <span className={cn('font-mono text-[0.52rem]', today ? 'font-medium text-signal-700' : 'text-steel-500')}>{d.day}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div className={cn(card, 'p-3 lg:col-span-2')}>
          <p className="mb-2.5 truncate text-[0.66rem] font-semibold text-ink-900">Sales orders by stage</p>
          <div className="flex h-2.5 gap-[2px] overflow-hidden rounded-[2px]">
            {stageMix.map((s) => (
              <div key={s.label} className={s.color} style={{ width: `${(s.value / total) * 100}%` }} />
            ))}
          </div>
          <ul className="mt-3 divide-y divide-line">
            {stageMix.map((s) => (
              <li key={s.label} className="flex items-center justify-between py-[0.3rem] text-[0.62rem] text-ink-700">
                <span className="flex items-center gap-1.5">
                  <span className={cn('size-2 rounded-[2px]', s.color)} />
                  {s.label}
                </span>
                <span className="font-mono font-medium tabular text-ink-950">{s.value}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="grid gap-2.5 lg:grid-cols-2">
        <DataTable
          dense
          showTitle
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
          showTitle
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
  const cols = 'grid-cols-[5rem_1fr_3.5rem_9rem_5rem]';
  return (
    <div className="relative overflow-x-auto">
      <div className={cn('min-w-[34rem] overflow-hidden', card)}>
        <div className={cn('grid items-center gap-3 border-b border-line bg-ivory px-3 py-[0.45rem]', cols, monoLabel)}>
          <span>Order</span>
          <span>Item</span>
          <span>Due</span>
          <span>Progress</span>
          <span>Status</span>
        </div>
        {otdRows.map((r) => (
          <div key={r.so} className={cn('grid items-center gap-3 border-b border-line px-3 py-[0.6rem] last:border-0', cols)}>
            <span className="font-mono text-[0.62rem] font-medium text-ink-950">{r.so}</span>
            <span className="truncate text-[0.64rem] text-ink-800">
              {r.item} <span className="text-steel-500">· {r.customer}</span>
            </span>
            <span className="font-mono text-[0.6rem] tabular text-ink-700">{r.due}</span>
            <span className="flex gap-[2px]" aria-hidden="true">
              {otdStages.map((s, i) => (
                <span
                  key={s}
                  className={cn(
                    'h-1.5 flex-1 rounded-[1px]',
                    i < r.stage ? (r.status === 'Late' ? 'bg-alert' : r.status === 'At risk' ? 'bg-warn' : 'bg-ok') : i === r.stage ? 'bg-ink-700' : 'bg-steel-100',
                  )}
                />
              ))}
            </span>
            <span>
              <StatusPill tone={toneFor(r.status)}>{r.status}</StatusPill>
            </span>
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
    <div className="space-y-2.5">
      <div className="grid grid-cols-3 gap-2.5">
        {[
          { k: 'Planned today', v: '19' },
          { k: 'Completed yesterday', v: '21' },
          { k: 'Blocked', v: '2', alert: true },
        ].map((t) => (
          <div key={t.k} className={cn(card, 'flex flex-col justify-between p-2.5')}>
            <p className={cn('flex items-start gap-1.5 leading-snug', monoLabel)}>
              {t.alert && <span aria-hidden="true" className="mt-[0.2rem] size-1.5 shrink-0 rounded-full bg-alert" />}
              <span>{t.k}</span>
            </p>
            <p className={cn('mt-1 text-lg font-semibold leading-tight tabular', t.alert ? 'text-[#a3302a]' : 'text-ink-950')}>{t.v}</p>
          </div>
        ))}
      </div>
      <div className="overflow-x-auto">
        <div className="grid min-w-[31rem] grid-cols-5 gap-1.5">
          {meetingCols.map((col) => (
            <div key={col.stage} className="min-w-0 rounded-[6px] border border-line bg-ivory p-1.5">
              <p className="mb-1.5 flex items-center justify-between gap-1 px-0.5 font-mono text-[0.55rem] uppercase tracking-[0.04em] text-steel-500">
                <span className="truncate">{col.stage}</span>
                <span className="rounded-full border border-line bg-white px-1.5 text-[0.52rem] font-medium tabular text-ink-900">{col.items.length}</span>
              </p>
              <div className="space-y-1">
                {col.items.map((it) => (
                  <div key={it} className="truncate rounded-[4px] border border-line bg-white px-1.5 py-[0.3rem] text-[0.58rem] text-ink-800 shadow-[0_1px_1px_rgb(23_33_43/0.04)]">
                    {it}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-start gap-2 rounded-[6px] border border-alert/25 bg-alert-soft px-2.5 py-2 text-[0.62rem] leading-snug text-[#8f2a24]">
        <AlertTriangle className="mt-px size-3 shrink-0" aria-hidden="true" />
        <span>Blocked: WO-3322 waiting on CT-200/5 (PO-2421 confirmed, due tomorrow) · WO-3319 rework after QC-5519</span>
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
    <div className="space-y-2">
      <div className={cn('divide-y divide-line overflow-hidden', card)}>
        {reports.map((r) => (
          <div key={r.dept} className="flex items-start gap-3 px-3 py-[0.6rem]">
            <span className="w-20 shrink-0 pt-px font-mono text-[0.6rem] font-medium uppercase tracking-[0.04em] text-ink-700">{r.dept}</span>
            <span className="min-w-0 flex-1 text-[0.64rem] leading-snug text-ink-800">{r.summary}</span>
            <StatusPill tone={r.status === 'Draft' ? 'neutral' : r.status === 'Reviewed' ? 'ok' : 'info'}>{r.status}</StatusPill>
          </div>
        ))}
      </div>
      <p className="pt-0.5 font-mono text-[0.55rem] text-steel-500">Activity counts filled from each module · summary, blockers and plan added by the department</p>
    </div>
  );
}

/* ─── Sales order stage tracker ──────────────────────────────────────────── */

export function SalesOrderView() {
  const stages = ['Draft', 'Confirmed', 'In production', 'Dispatched'];
  const current = 2;
  const next = ['Purchase req.', 'Work order', 'Proforma', 'Tax invoice', 'Challan', 'Dispatch'];
  return (
    <div className="space-y-3">
      <div className={cn(card, 'flex items-center gap-1.5 px-3 py-2.5')}>
        {stages.map((s, i) => (
          <div key={s} className="flex min-w-0 flex-1 items-center gap-1.5">
            <span
              className={cn(
                'flex size-[1.1rem] shrink-0 items-center justify-center rounded-full font-mono text-[0.5rem] font-medium',
                i < current && 'bg-ink-800 text-white',
                i === current && 'bg-signal-600 text-white ring-[3px] ring-signal-soft',
                i > current && 'border border-line-strong bg-white text-steel-500',
              )}
            >
              {i < current ? <Check className="size-2.5" aria-hidden="true" strokeWidth={3} /> : i + 1}
            </span>
            <span className={cn('truncate text-[0.6rem]', i === current ? 'font-semibold text-ink-950' : i < current ? 'text-ink-700' : 'text-steel-500')}>{s}</span>
            {i < stages.length - 1 && <span className={cn('h-px min-w-2 flex-1', i < current ? 'bg-ink-800' : 'bg-line-strong')} />}
          </div>
        ))}
      </div>
      <div className={cn(card, 'grid grid-cols-2 gap-x-3 gap-y-2.5 p-3 text-[0.62rem]')}>
        {[
          ['Customer', 'Customer C'],
          ['Customer PO', 'PO/7781 · 02 Dec'],
          ['Part no. (customer)', 'C-PNL-40-R4'],
          ['Currency', 'INR'],
          ['Delivery', '12 Dec · Ex-works'],
          ['Payment', '30% advance · 30 days'],
        ].map(([k, v]) => (
          <div key={k} className="min-w-0">
            <p className={cn('mb-1', monoLabel, 'text-[0.52rem]')}>{k}</p>
            <p className="truncate rounded-[4px] border border-line bg-canvas px-2 py-[0.35rem] text-ink-900">{v}</p>
          </div>
        ))}
      </div>
      <div>
        <p className={cn('mb-1.5', monoLabel)}>Next steps</p>
        <div className="flex flex-wrap gap-1.5">
          {next.map((n) => (
            <span key={n} className="inline-flex items-center gap-1 rounded-[4px] border border-line-strong bg-white px-2 py-1 text-[0.6rem] font-medium text-ink-800">
              <span className="text-signal-700">+</span> {n}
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

/** Stage share bar colours: earlier stages lighter, later stages darker. */
const shareShades = ['bg-steel-300', 'bg-blue-400', 'bg-blue', 'bg-blue-700'];

export function LiveBoardView({ columns = 2 }: { columns?: 1 | 2 }) {
  return (
    <div className={cn('grid gap-2.5', columns === 2 ? 'sm:grid-cols-2' : 'grid-cols-1')}>
      {boardCards.map((card_) => {
        const total = card_.chips.reduce((s, [, n]) => s + n, 0);
        return (
          <div key={card_.name} className={cn(card, 'p-3')}>
            <div className="mb-2.5 flex items-center justify-between">
              <p className="text-[0.68rem] font-semibold text-ink-900">{card_.name}</p>
              <span className="inline-flex items-center gap-0.5 rounded-[4px] bg-signal-600 px-1.5 py-[0.2rem] text-[0.55rem] font-semibold text-white">
                <Plus className="size-2.5" aria-hidden="true" strokeWidth={2.6} />
                New
              </span>
            </div>
            <div aria-hidden="true" className="mb-2.5 flex h-1 gap-[2px] overflow-hidden rounded-full">
              {card_.chips.map(([label, n], i) => (
                <span key={label} className={shareShades[i]} style={{ width: `${(n / total) * 100}%` }} />
              ))}
            </div>
            <div className="flex flex-wrap gap-1">
              {card_.chips.map(([label, n]) => (
                <span key={label} className="inline-flex items-center gap-1 rounded-full border border-line bg-white px-1.5 py-[0.15rem] text-[0.56rem] text-ink-700">
                  {label} <span className="font-mono font-medium tabular text-ink-950">{n}</span>
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
