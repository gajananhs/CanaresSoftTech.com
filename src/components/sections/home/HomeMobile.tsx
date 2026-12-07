import { Bell, Download, MonitorSmartphone } from 'lucide-react';
import { SectionHeader } from '../../ui/SectionHeader';
import { MobileApproval, MobileAttendance, MobileLiveBoard, PhoneFrame } from '../../previews/Mobile';
import { PreviewNote } from '../../ui/PreviewNote';

const features = [
  { icon: MonitorSmartphone, title: 'Mobile-responsive interface', text: 'Every screen adapts to phones and tablets — the same system, not a cut-down app.' },
  { icon: Download, title: 'Installable application', text: 'Install CANARES Factoryx to the home screen on Android and iPhone, straight from the browser.' },
  { icon: Bell, title: 'Notifications', text: 'Approval requests and alerts reach people wherever they are.' },
];

/** Section 11 — mobile accessibility. */
export function HomeMobile() {
  return (
    <section className="relative overflow-hidden border-t border-line bg-mist py-24 sm:py-32 lg:py-40" aria-labelledby="mobile-heading">
      <div className="container-x grid grid-cols-1 items-center gap-16 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-5">
          <SectionHeader
            index="10"
            eyebrow="Mobile"
            size="lg"
            title={<span id="mobile-heading">Approvals, attendance and updates — from the shop floor or the road.</span>}
            lede="Managers approve from wherever they are. Employees mark GPS attendance and apply for leave. Field sales report visits and claim expenses."
          />
          <ul className="mt-10 space-y-6">
            {features.map((f) => (
              <li key={f.title} className="flex gap-4" data-reveal>
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-line bg-white text-signal-700 shadow-hair">
                  <f.icon className="size-[1.1rem]" aria-hidden="true" strokeWidth={1.7} />
                </span>
                <span>
                  <span className="block font-semibold text-ink-950">{f.title}</span>
                  <span className="mt-1 block text-[0.95rem] leading-relaxed text-ink-700">{f.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0 lg:col-span-7">
          <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 relative overflow-x-auto px-5 pb-12 sm:mx-0 sm:pb-4 sm:justify-center sm:overflow-visible sm:px-0" data-reveal>
            <PhoneFrame label="Live board" className="snap-center sm:translate-y-10">
              <MobileLiveBoard />
            </PhoneFrame>
            <PhoneFrame label="Approval request" className="snap-center sm:-translate-y-2">
              <MobileApproval />
            </PhoneFrame>
            <PhoneFrame label="GPS attendance" className="snap-center sm:hidden xl:block xl:translate-y-14">
              <MobileAttendance />
            </PhoneFrame>
          </div>
          <PreviewNote className="mt-2 justify-center sm:mt-10" />
        </div>
      </div>
    </section>
  );
}
