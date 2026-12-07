import { ArrowLeftRight, ArrowLeft, ArrowRight } from 'lucide-react';
import { integrations, type Integration } from '../../content/integrations';
import { Logo } from '../ui/Logo';
import { cn } from '../../lib/cn';

const leftIds = ['indiamart', 'po-import', 'hr-sso'];
const rightIds = ['tally', 'gst-einvoice', 'whatsapp', 'supplier-links', 'email'];

function DirectionIcon({ i, side }: { i: Integration; side: 'left' | 'right' }) {
  if (i.direction === 'two-way' || i.direction === 'built-in') return <ArrowLeftRight className="size-3" aria-hidden="true" />;
  const towardsCore = i.direction === 'inbound';
  if (side === 'left') return towardsCore ? <ArrowRight className="size-3" aria-hidden="true" /> : <ArrowLeft className="size-3" aria-hidden="true" />;
  return towardsCore ? <ArrowLeft className="size-3" aria-hidden="true" /> : <ArrowRight className="size-3" aria-hidden="true" />;
}

function Node({ i, side }: { i: Integration; side: 'left' | 'right' }) {
  return (
    <div className={cn('relative flex items-center', side === 'left' ? 'lg:flex-row' : 'lg:flex-row-reverse')} data-reveal>
      <div className="w-full rounded-[8px] border border-line bg-white p-4 shadow-card lg:w-[15.5rem] lg:shrink-0">
        <p className="label-mono text-steel-500">{i.category}</p>
        <p className="mt-1 font-semibold text-ink-950">{i.name}</p>
        <p className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-[0.68rem] text-blue">
          <DirectionIcon i={i} side={side} /> {i.directionLabel}
        </p>
      </div>
      {/* Connector: hairline rail with blue information flow moving toward or away from the core. */}
      <span aria-hidden="true" className="relative hidden h-px flex-1 bg-line-strong lg:block">
        <span className={cn('absolute top-1/2 size-[5px] -translate-y-1/2 rounded-full bg-blue', side === 'left' ? '-left-[3px]' : '-right-[3px]')} />
        <span className="absolute inset-0 overflow-hidden">
          <svg className="h-[2px] w-full" preserveAspectRatio="none" viewBox="0 0 100 2">
            <line x1="0" y1="1" x2="100" y2="1" stroke="#356b91" strokeWidth="2" className="flow-dash" style={i.direction === 'inbound' === (side === 'left') ? undefined : { animationDirection: 'reverse' }} />
          </svg>
        </span>
      </span>
    </div>
  );
}

/** Decorative hub: the core (brand orange) with information flowing (blue) to eight connected systems. */
function HubGlyph() {
  const spokes = Array.from({ length: 8 }, (_, k) => {
    const a = (k / 8) * Math.PI * 2 - Math.PI / 2 + Math.PI / 8;
    return { x: 80 + Math.cos(a) * 62, y: 80 + Math.sin(a) * 62 };
  });
  return (
    <div aria-hidden="true" className="relative my-8 hidden flex-1 items-center justify-center lg:flex">
      <svg viewBox="0 0 160 160" className="w-full max-w-[10.5rem]">
        <circle cx="80" cy="80" r="62" fill="none" stroke="#dfe5ea" />
        <circle cx="80" cy="80" r="40" fill="none" stroke="#c7d0d8" strokeDasharray="2 4" />
        {spokes.map((p, k) => (
          <g key={k}>
            <line x1="80" y1="80" x2={p.x} y2={p.y} stroke="#dfe5ea" />
            <circle cx={p.x} cy={p.y} r="4.5" fill="#ffffff" stroke="#356b91" strokeWidth="1.5" />
          </g>
        ))}
        <circle cx="80" cy="80" r="17" fill="#fdece5" stroke="#f05a28" strokeOpacity="0.5" />
        <circle cx="80" cy="80" r="5" fill="#f05a28" />
      </svg>
    </div>
  );
}

/** Connected business ecosystem: verified integrations around the CANARES Factoryx core. */
export function IntegrationHub(_props: { /** @deprecated Single light theme; ignored. */ tone?: 'light' | 'dark' }) {
  const left = leftIds.map((id) => integrations.find((i) => i.id === id)!);
  const right = rightIds.map((id) => integrations.find((i) => i.id === id)!);
  return (
    <div className="grid items-stretch gap-6 lg:grid-cols-[1fr_17rem_1fr] lg:gap-0">
      <div className="flex flex-col justify-around gap-4 sm:grid sm:grid-cols-2 lg:flex">
        {left.map((i) => (
          <Node key={i.id} i={i} side="left" />
        ))}
      </div>
      <div className="order-first flex lg:order-none" data-reveal>
        <div className="relative flex w-full flex-col justify-between overflow-hidden rounded-[10px] border border-line-strong bg-white p-6 shadow-float lg:min-h-[30rem]">
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-signal" />
          <div aria-hidden="true" className="grid-paper pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
          <div className="relative">
            <p className="label-mono text-steel-500">Core platform</p>
            <Logo className="mt-5" />
          </div>
          <HubGlyph />
          <ul className="relative mt-8 text-sm text-ink-700">
            {['Orders & billing', 'Purchase & suppliers', 'CRM & leads', 'Dispatch', 'HR & attendance'].map((x) => (
              <li key={x} className="flex items-center gap-2.5 border-t border-line py-2.5 last:pb-0">
                <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-blue-400" />
                {x}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="flex flex-col justify-around gap-4 sm:grid sm:grid-cols-2 lg:flex">
        {right.map((i) => (
          <Node key={i.id} i={i} side="right" />
        ))}
      </div>
    </div>
  );
}
