import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { SectionHeader } from '../../ui/SectionHeader';
import { IntegrationHub } from '../../visuals/IntegrationHub';

/** Section 9 — connected business ecosystem. */
export function HomeEcosystem() {
  return (
    <section className="border-t border-line bg-ivory py-24 sm:py-32 lg:py-40" aria-labelledby="ecosystem-heading">
      <div className="container-x">
        <SectionHeader
          index="08"
          eyebrow="Connected business ecosystem"
          title={<span id="ecosystem-heading">Connected to the systems your business already uses.</span>}
          lede="Accounts stays in Tally. Enquiries keep arriving from IndiaMART. Suppliers keep using WhatsApp. CANARES Factoryx connects to each of them, so the information flows without re-entry."
          align="split"
        />
        <div className="mt-16">
          <IntegrationHub />
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-line-strong pt-8">
          <p className="max-w-2xl text-sm text-steel-600">Only integrations confirmed in the CANARES Factoryx capability set are shown. Ask about other systems during your demo.</p>
          <Link to="/integrations" className="link-arrow text-ink-950 hover:text-signal-700">
            Integration details <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
