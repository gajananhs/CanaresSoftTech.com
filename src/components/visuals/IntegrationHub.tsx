import { ArrowLeftRight, ArrowLeft, ArrowRight } from 'lucide-react';
import { integrations, type Integration } from '../../content/integrations';
import { cn } from '../../lib/cn';

const leftIds = ['indiamart', 'po-import', 'hr-sso'];
const rightIds = ['tally', 'gst-einvoice', 'whatsapp', 'supplier-links', 'email'];

function DirectionIcon({ i, side }: { i: Integration; side: 'left' | 'right' }) {
  if (i.direction === 'two-way' || i.direction === 'built-in') return <ArrowLeftRight className="size-3" aria-hidden="true" />;
  const towardsCore = i.direction === 'inbound';
  if (side === 'left') return towardsCore ? <ArrowRight className="size-3" aria-hidden="true" /> : <ArrowLeft className="size-3" aria-hidden="true" />;
  return towardsCore ? <ArrowLeft className="size-3" aria-hidden="true" /> : <ArrowRight className="size-3" aria-hidden="true" />;
}

function Node({ i, side, tone }: { i: Integration; side: 'left' | 'right'; tone: 'light' | 'dark' }) {
  const dark = tone === 'dark';
  return (
    <div className={cn('relative flex items-center', side === 'left' ? 'lg:flex-row' : 'lg:flex-row-reverse')} data-reveal>
      <div className={cn('w-full rounded-[3px] p-4 lg:w-[15.5rem] lg:shrink-0', dark ? 'bg-ink-800 ring-1 ring-white/10' : 'bg-white ring-1 ring-ink-900/10')}>
        <p className={cn('label-mono', dark ? 'text-steel-400' : 'text-steel-500')}>{i.category}</p>
        <p className={cn('mt-1 font-semibold', dark ? 'text-white' : 'text-ink-950')}>{i.name}</p>
        <p className={cn('mt-1.5 inline-flex items-center gap-1.5 font-mono text-[0.68rem]', dark ? 'text-flux' : 'text-flux-600')}>
          <DirectionIcon i={i} side={side} /> {i.directionLabel}
        </p>
      </div>
      <span aria-hidden="true" className={cn('relative hidden h-px flex-1 lg:block', dark ? 'bg-white/20' : 'bg-ink-900/20')}>
        <span className={cn('absolute inset-0 overflow-hidden')}>
          <svg className="h-[2px] w-full" preserveAspectRatio="none" viewBox="0 0 100 2">
            <line x1="0" y1="1" x2="100" y2="1" stroke="#f2581b" strokeWidth="2" className="flow-dash" style={i.direction === 'inbound' === (side === 'left') ? undefined : { animationDirection: 'reverse' }} />
          </svg>
        </span>
      </span>
    </div>
  );
}

/** Connected business ecosystem: verified integrations around the CANARES ERP core. */
export function IntegrationHub({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const left = leftIds.map((id) => integrations.find((i) => i.id === id)!);
  const right = rightIds.map((id) => integrations.find((i) => i.id === id)!);
  const dark = tone === 'dark';
  return (
    <div className="grid items-stretch gap-6 lg:grid-cols-[1fr_15rem_1fr] lg:gap-0">
      <div className="flex flex-col justify-around gap-4">
        {left.map((i) => (
          <Node key={i.id} i={i} side="left" tone={tone} />
        ))}
      </div>
      <div className="order-first flex lg:order-none" data-reveal>
        <div className={cn('flex w-full flex-col justify-between rounded-[4px] p-6 lg:min-h-[30rem]', dark ? 'bg-signal text-ink-950' : 'bg-ink-900 text-white')}>
          <div>
            <p className={cn('label-mono', dark ? 'text-ink-900/70' : 'text-steel-400')}>Core platform</p>
            <p className="mt-3 text-2xl font-bold tracking-[0.04em]" style={{ fontStretch: '115%' }}>
              CANARES
            </p>
            <p className={cn('font-mono text-sm tracking-[0.2em]', dark ? 'text-ink-900' : 'text-signal')}>ERP</p>
          </div>
          <ul className={cn('mt-8 space-y-2 text-sm', dark ? 'text-ink-900' : 'text-steel-200')}>
            {['Orders & billing', 'Purchase & suppliers', 'CRM & leads', 'Dispatch', 'HR & attendance'].map((x) => (
              <li key={x} className={cn('border-t pt-2', dark ? 'border-ink-900/20' : 'border-white/10')}>
                {x}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="flex flex-col justify-around gap-4">
        {right.map((i) => (
          <Node key={i.id} i={i} side="right" tone={tone} />
        ))}
      </div>
    </div>
  );
}
