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
    <section className="relative overflow-hidden border-t border-line bg-white py-24 sm:py-32 lg:py-40" aria-labelledby="security-heading">
      <div className="container-x grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-14">
        <div className="min-w-0 lg:col-span-5">
          <p className="eyebrow flex items-center gap-3 text-steel-600" data-reveal>
            <span className="text-signal-700">09</span>
            <span aria-hidden="true" className="h-px w-8 bg-signal/60" />
            Security &amp; administration
          </p>
          <div className="mt-8 flex items-end gap-5 border-b border-line pb-8" data-reveal>
            <span className="text-[clamp(6rem,14vw,11rem)] font-semibold leading-[0.8] tracking-[-0.05em] text-ink-950 tabular" style={{ fontStretch: '85%' }}>
              {site.facts.roles}
            </span>
            <span className="flex items-center gap-2 pb-2 font-mono text-sm uppercase tracking-[0.14em] text-signal-700">
              <span aria-hidden="true" className="size-2 rounded-full bg-signal" />
              roles
            </span>
          </div>
          <h2 id="security-heading" className="heading-lg mt-8 text-ink-950 text-balance" data-reveal>
            The right access for every person in the plant — and nothing more.
          </h2>
          <p className="mt-5 text-[1.05rem] leading-relaxed text-steel-600" data-reveal>
            Modules a role cannot use disappear from its menu. View-only access removes create and edit controls. Administrators decide, module by module, who sees and
            who changes.
          </p>
          <Link to="/security" className="link-arrow mt-8 text-ink-950 hover:text-signal-700" data-reveal>
            Security &amp; administration <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="min-w-0 lg:col-span-7">
          <div data-reveal>
            <PermissionMatrix highlightRole="View-only" />
            <PreviewNote className="mt-4">
              Illustrative subset of roles · access set per module as No access, View or Edit
            </PreviewNote>
          </div>
          <ul className="mt-12 grid gap-x-10 sm:grid-cols-2">
            {points.map((p) => (
              <li key={p.title} className="flex gap-4 border-t border-line py-6" data-reveal>
                <span className="flex size-9 shrink-0 items-center justify-center rounded-[6px] border border-line bg-ivory text-signal-700">
                  <p.icon className="size-[1.05rem]" aria-hidden="true" strokeWidth={1.7} />
                </span>
                <span>
                  <span className="block font-semibold text-ink-950">{p.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-steel-600">{p.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
