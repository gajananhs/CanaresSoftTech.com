import { Link } from 'react-router';
import { ArrowRight, BookOpen, Eye, KeyRound, LifeBuoy, ListChecks, Mail, UserCog, Users } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { CtaBand } from '../components/layout/CtaBand';
import { ButtonLink } from '../components/ui/ButtonLink';
import { SectionHeader } from '../components/ui/SectionHeader';
import { PermissionMatrix } from '../components/previews/PermissionMatrix';
import { PreviewNote } from '../components/ui/PreviewNote';
import { site } from '../config/site';

const controls = [
  {
    icon: Users,
    title: `${site.facts.roles} roles`,
    text: 'Roles reflect how a manufacturing business divides responsibility — from sales and purchase to stores, production, quality, dispatch and accounts.',
  },
  {
    icon: UserCog,
    title: 'Per-user permissions',
    text: 'Adjust access for an individual beyond their role, so exceptions are handled without creating new roles for every person.',
  },
  {
    icon: Eye,
    title: 'View-only role',
    text: 'Give reviewers, observers and management read access to records without the ability to create or change anything.',
  },
  {
    icon: KeyRound,
    title: 'Secure login',
    text: 'Every user signs in to their own authenticated account, and the HR application is reached through single sign-on.',
  },
  {
    icon: LifeBuoy,
    title: 'Support tickets',
    text: 'Users raise support requests from inside the system and follow them through to resolution.',
  },
  {
    icon: BookOpen,
    title: 'SOP/ISO document library',
    text: 'Standard operating procedures and ISO documentation are kept in one controlled library, alongside the system that runs the processes they describe.',
  },
];

const howItWorks = [
  { title: 'The menu adapts to the role', text: 'Modules a role cannot use do not appear in its menu at all.' },
  { title: 'View access removes edit controls', text: 'Where a role has view-only access, create and edit actions are not offered.' },
  { title: 'Access is set module by module', text: 'For every role and module, administrators choose No access, View or Edit.' },
  { title: 'Decisions are recorded', text: 'Approvals in multi-level workflows are notified by email and recorded against the document.' },
];

export default function SecurityPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Security' }]}
        eyebrow="Security & administration"
        title="Everyone in the plant gets the access their job needs. Nothing more."
        lede={`CANARES Factoryx controls access through ${site.facts.roles} roles, per-user permissions and a view-only role — with secure login, in-system support tickets and a controlled SOP/ISO document library.`}
        actions={<ButtonLink to="/contact">Book a demo</ButtonLink>}
      />

      <section className="bg-white py-24 sm:py-32" aria-labelledby="matrix-heading">
        <div className="container-x grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-end gap-4" data-reveal>
              <span className="text-[clamp(5.5rem,12vw,9.5rem)] font-semibold leading-[0.8] tracking-[-0.05em] text-ink-950 tabular" style={{ fontStretch: '85%' }}>
                {site.facts.roles}
              </span>
              <span className="pb-1.5 font-mono text-sm uppercase tracking-[0.14em] text-signal-700">roles</span>
            </div>
            <h2 id="matrix-heading" className="heading-lg mt-8 text-ink-950" data-reveal>
              Access designed around how a factory is organised.
            </h2>
            <ul className="mt-8 space-y-5">
              {howItWorks.map((h) => (
                <li key={h.title} className="border-t border-line pt-5" data-reveal>
                  <p className="font-semibold text-ink-950">{h.title}</p>
                  <p className="mt-1 text-[0.95rem] leading-relaxed text-ink-700">{h.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0 lg:col-span-7">
            <div className="lg:sticky lg:top-28" data-reveal>
              <PermissionMatrix highlightRole="View-only" />
              <PreviewNote className="mt-3">Illustrative subset of roles · No access / View / Edit per module</PreviewNote>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-ivory py-24 sm:py-32" aria-labelledby="controls-heading">
        <div className="container-x">
          <SectionHeader index="02" eyebrow="Administrative controls" title={<span id="controls-heading">Controls for administrators and the people they support.</span>} align="split" />
          <ul className="mt-14 grid gap-px overflow-hidden rounded-[8px] border border-line bg-line shadow-card md:grid-cols-2 lg:grid-cols-3">
            {controls.map((c, i) => (
              <li key={c.title} className="flex flex-col bg-white p-7 sm:p-8" data-reveal>
                <div className="flex items-start justify-between gap-6">
                  <span className="flex size-11 items-center justify-center rounded-[8px] bg-signal-soft text-signal-700">
                    <c.icon className="size-5" aria-hidden="true" strokeWidth={1.7} />
                  </span>
                  <span aria-hidden="true" className="font-mono text-xs text-steel-500">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-semibold tracking-tight text-ink-950 sm:mt-8">{c.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-700">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line bg-white py-24 sm:py-32" aria-labelledby="governance-heading">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader index="03" eyebrow="Process governance" size="lg" title={<span id="governance-heading">Control is also about how work is approved.</span>} />
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
            {[
              { icon: ListChecks, title: 'Multi-level approvals', text: 'Purchase orders, engineering changes, leave, salary advances and dispatch go through the approval levels you define.', to: '/automation' },
              { icon: Mail, title: 'Email notifications', text: 'Approvers are notified by email at each level, so requests do not wait unseen.', to: '/automation' },
              { icon: KeyRound, title: 'Electronic engineering approvals', text: 'Drawings, BOMs and ECR/ECNs are approved in the system before release to production.', to: '/modules/design-engineering' },
              { icon: Eye, title: 'Dispatch permissions', text: 'Goods leave the plant only with dispatch permission recorded.', to: '/modules/dispatch' },
            ].map((g) => (
              <Link key={g.title} to={g.to} className="group block border-t border-line-strong pt-6 transition-colors hover:border-ink-900" data-reveal>
                <g.icon className="size-5 text-signal-700" aria-hidden="true" strokeWidth={1.7} />
                <p className="mt-4 text-lg font-semibold text-ink-950">{g.title}</p>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-700">{g.text}</p>
                <span className="link-arrow mt-4 text-sm text-ink-900 group-hover:text-signal-700">
                  Learn more <ArrowRight className="size-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Walk through roles and permissions with our team." />
    </>
  );
}
