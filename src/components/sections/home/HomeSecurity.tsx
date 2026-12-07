import { Link } from 'react-router';
import { ArrowRight, BookOpen, Eye, KeyRound, LifeBuoy, UserCog, Users } from 'lucide-react';
import { PermissionMatrix } from '../../previews/PermissionMatrix';
import { PreviewNote } from '../../ui/PreviewNote';
import { site } from '../../../config/site';

const points = [
  { icon: Users, title: `${site.facts.roles} roles`, text: 'Roles that mirror how responsibility is divided in a manufacturing business.' },
  { icon: UserCog, title: 'Per-user permissions', text: 'Fine-tune access for an individual beyond their role.' },
  { icon: Eye, title: 'View-only role', text: 'Reviewers see records without create or edit controls.' },
  { icon: KeyRound, title: 'Secure login', text: 'Every user signs in to their own authenticated account.' },
  { icon: LifeBuoy, title: 'Support tickets', text: 'Raise and track support requests inside the system.' },
  { icon: BookOpen, title: 'SOP/ISO document library', text: 'Procedures and ISO documents in one controlled library.' },
];

/** Section 10 — enterprise security & administration. */
export function HomeSecurity() {
  return (
    <section className="surface-ink relative overflow-hidden py-24 sm:py-32 lg:py-40" aria-labelledby="security-heading">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <p className="eyebrow flex items-center gap-3 text-steel-400" data-reveal>
            <span className="text-signal">09</span>
            <span aria-hidden="true" className="h-px w-8 bg-white/25" />
            Security &amp; administration
          </p>
          <div className="mt-8 flex items-end gap-5" data-reveal>
            <span className="text-[clamp(6rem,14vw,11rem)] font-semibold leading-[0.8] tracking-[-0.05em] text-white tabular" style={{ fontStretch: '85%' }}>
              {site.facts.roles}
            </span>
            <span className="pb-2 font-mono text-sm uppercase tracking-[0.14em] text-signal">roles</span>
          </div>
          <h2 id="security-heading" className="heading-lg mt-8 text-white text-balance" data-reveal>
            The right access for every person in the plant — and nothing more.
          </h2>
          <p className="mt-5 text-[1.05rem] leading-relaxed text-steel-300" data-reveal>
            Modules a role cannot use disappear from its menu. View-only access removes create and edit controls. Administrators decide, module by module, who sees and
            who changes.
          </p>
          <Link to="/security" className="link-arrow mt-8 text-white" data-reveal>
            Security &amp; administration <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="lg:col-span-7">
          <div data-reveal>
            <PermissionMatrix highlightRole="View-only" onDark />
            <PreviewNote className="mt-3" tone="light">
              Illustrative subset of roles · access set per module as No access, View or Edit
            </PreviewNote>
          </div>
          <ul className="mt-12 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {points.map((p) => (
              <li key={p.title} className="flex gap-4" data-reveal>
                <p.icon className="mt-0.5 size-5 shrink-0 text-signal" aria-hidden="true" strokeWidth={1.7} />
                <span>
                  <span className="block font-semibold text-white">{p.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-steel-300">{p.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
