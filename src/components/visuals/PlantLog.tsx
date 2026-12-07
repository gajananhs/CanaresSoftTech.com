import { useEffect, useState } from 'react';
import type { AutomationKind } from '../../content/automationKinds';
import { KindTag } from '../ui/KindTag';
import { useInView } from '../../hooks/useInView';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { cn } from '../../lib/cn';

interface LogEvent {
  time: string;
  kind: AutomationKind;
  text: string;
  module: string;
}

/** Illustrative sequence showing how CANARES ERP capabilities work through a plant day. */
const events: LogEvent[] = [
  { time: '06:00', kind: 'scheduled', text: 'Daily production and business alerts sent to department heads', module: '01' },
  { time: '07:00', kind: 'scheduled', text: 'Packing slips generated for 5 orders ready to ship', module: '12' },
  { time: '08:00', kind: 'scheduled', text: 'Hourly procurement run: 3 shortages found, indents raised', module: '07' },
  { time: '08:12', kind: 'approval', text: 'PO-2423 approved at level 2 — purchase manager notified by email', module: '07' },
  { time: '08:14', kind: 'rule', text: 'PO-2423 sent to Supplier B on WhatsApp', module: '07' },
  { time: '08:31', kind: 'rule', text: 'Supplier B confirmed PO-2423 from the link', module: '08' },
  { time: '09:05', kind: 'rule', text: 'QC-5521 failed incoming inspection — NCR-0442 raised', module: '05' },
  { time: '09:20', kind: 'rule', text: 'IndiaMART enquiry LD-7783 assigned to Sales user 1', module: '10' },
  { time: '10:02', kind: 'rule', text: 'INV-2611 posted to Tally with IRN and QR code', module: '13' },
  { time: '10:15', kind: 'rule', text: 'WO-3331 generated from SO-1192 — awaiting production approval', module: '03' },
  { time: '10:40', kind: 'approval', text: 'Dispatch DS-0915 authorised — customer dispatch email sent', module: '12' },
  { time: '11:00', kind: 'scheduled', text: 'Hourly procurement run: requirements covered, no new indents', module: '07' },
];

const VISIBLE = 5;

export function PlantLog({ className }: { className?: string }) {
  const reduced = usePrefersReducedMotion();
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.2 });
  const [head, setHead] = useState(VISIBLE - 1);

  useEffect(() => {
    if (reduced || !inView) return;
    const t = window.setInterval(() => {
      if (document.visibilityState === 'visible') setHead((h) => h + 1);
    }, 2800);
    return () => window.clearInterval(t);
  }, [reduced, inView]);

  const visible = Array.from({ length: VISIBLE }, (_, k) => {
    const idx = head - k;
    return { idx, ev: events[((idx % events.length) + events.length) % events.length] };
  });

  return (
    <div
      ref={ref}
      className={cn('overflow-hidden rounded-[4px] bg-ink-850 ring-1 ring-white/12', 'shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)]', className)}
    >
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <p className="label-mono flex items-center gap-2 text-steel-200">
          <span className="relative flex size-2">
            <span className="absolute inset-0 rounded-full bg-ok blink-soft" />
          </span>
          Plant activity log
        </p>
        <p className="label-mono text-steel-500">Illustrative</p>
      </div>
      <ol className="divide-y divide-white/[0.06]" aria-label="Illustrative sequence of CANARES ERP activity during a plant day">
        {visible.map(({ idx, ev }, k) => (
          <li key={idx} className={cn('flex items-start gap-3 px-4 py-3', k === 0 && !reduced && 'log-enter')}>
            <span className="w-11 shrink-0 pt-0.5 font-mono text-[0.72rem] text-steel-400 tabular">{ev.time}</span>
            <span className="min-w-0 flex-1">
              <span className="block text-[0.84rem] leading-snug text-steel-100">{ev.text}</span>
              <span className="mt-1.5 flex items-center gap-2">
                <KindTag kind={ev.kind} tone="dark" />
                <span className="font-mono text-[0.62rem] text-steel-500">Module {ev.module}</span>
              </span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
