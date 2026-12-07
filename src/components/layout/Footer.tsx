import { Link } from 'react-router';
import { ArrowRight, Mail, Phone } from 'lucide-react';
import { Logo } from '../ui/Logo';
import { footerNav } from '../../content/navigation';
import { site } from '../../config/site';

export function Footer() {
  const year = new Date().getFullYear();
  const { email, phone } = site.contact;
  return (
    <footer className="relative overflow-hidden border-t border-line bg-ivory" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Site footer
      </h2>
      <div className="container-x pb-10 pt-20 lg:pt-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" aria-label="CANARES Factoryx — home" className="inline-block">
              <Logo />
            </Link>
            <p className="mt-8 max-w-sm text-[1.5rem] font-semibold leading-snug tracking-tight text-ink-950 text-balance">
              Human mind leads. <span className="text-blue">Agents deliver.</span>
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-steel-600">
              Your entire factory, one intelligent system:{' '}
{site.facts.modules} integrated modules and {site.facts.features} features for manufacturers — from engineering and procurement to
              production, quality, dispatch and billing.
            </p>
            <Link to="/contact" className="btn btn-primary mt-8">
              Book a demo <ArrowRight aria-hidden="true" className="btn-arrow size-4" />
            </Link>
            {(email || phone) && (
              <ul className="mt-8 space-y-2 text-sm text-ink-700">
                {email && (
                  <li>
                    <a href={`mailto:${email}`} className="inline-flex items-center gap-2 hover:text-ink-950">
                      <Mail aria-hidden="true" className="size-4 text-steel-500" /> {email}
                    </a>
                  </li>
                )}
                {phone && (
                  <li>
                    <a href={`tel:${phone.replace(/[^+\d]/g, '')}`} className="inline-flex items-center gap-2 hover:text-ink-950">
                      <Phone aria-hidden="true" className="size-4 text-steel-500" /> {phone}
                    </a>
                  </li>
                )}
              </ul>
            )}
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-4 lg:col-span-8">
            {footerNav.map((col) => (
              <nav key={col.heading} aria-label={col.heading}>
                <p className="label-mono mb-5 text-steel-600">{col.heading}</p>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link to={link.to} className="text-[0.925rem] text-ink-700 transition-colors hover:text-ink-950">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none mt-20 select-none overflow-hidden whitespace-nowrap text-[18vw] font-bold leading-[0.8] tracking-[-0.04em] text-ink-900/[0.045] lg:text-[13.5rem]"
          style={{ fontStretch: '125%' }}
        >
          CANARES
        </div>

        <div className="mt-6 flex flex-col gap-4 border-t border-line pt-8 text-sm text-steel-600 md:flex-row md:items-center md:justify-between">
          <p>© {year} CANARES. All rights reserved. CANARES Factoryx — {site.tagline}</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link to="/privacy" className="hover:text-ink-950">
                Privacy notice
              </Link>
            </li>
            <li>
              <Link to="/terms" className="hover:text-ink-950">
                Terms of use
              </Link>
            </li>
            <li>
              <a href="/sitemap.xml" className="hover:text-ink-950">
                Sitemap
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
