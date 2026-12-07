import { Link } from 'react-router';
import { LegalPage, type LegalSection } from '../components/layout/LegalPage';
import { site } from '../config/site';

const sections: LegalSection[] = [
  {
    id: 'use',
    title: 'Using this website',
    body: (
      <p>
        This website provides general information about {site.name}. By using it, you agree to these terms. If you do not agree, please do not use the website.
      </p>
    ),
  },
  {
    id: 'information',
    title: 'Product information',
    body: (
      <>
        <p>
          We aim to describe {site.name} accurately, but the content on this website is for general information only. It is not an offer, and it does not form part
          of any agreement. The capabilities, configuration and scope that apply to your business are confirmed during a demonstration and in the agreement you make
          with us.
        </p>
        <p>
          Interface previews on this website are recreated illustrations populated with sample data. They show how the product is organised; they are not screenshots
          of a customer system, and the names, figures and records shown are not real.
        </p>
      </>
    ),
  },
  {
    id: 'ip',
    title: 'Names and content',
    body: (
      <p>
        The {site.shortName} name, the website’s content and its design belong to their owners. Third-party names mentioned on this website, such as Tally,
        IndiaMART and WhatsApp, are the trademarks of their respective owners and are used only to describe integrations.
      </p>
    ),
  },
  {
    id: 'availability',
    title: 'Availability',
    body: <p>We may change, suspend or withdraw any part of this website at any time, and we do not guarantee that it will always be available or free of errors.</p>,
  },
  {
    id: 'liability',
    title: 'Limitation of liability',
    body: (
      <p>
        To the extent permitted by law, we are not liable for any loss arising from the use of, or reliance on, the general information on this website. Nothing in
        these terms limits any liability that cannot be limited by law.
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Questions',
    body: (
      <p>
        If you have questions about these terms, please contact us through the{' '}
        <Link to="/contact" className="font-medium text-ink-950 underline underline-offset-2">
          Book a demo
        </Link>{' '}
        page. Our{' '}
        <Link to="/privacy" className="font-medium text-ink-950 underline underline-offset-2">
          privacy notice
        </Link>{' '}
        explains how we handle the information you send us.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      crumb="Terms"
      eyebrow="Website terms"
      title="Terms of use for this website."
      lede="The conditions that apply when you browse this website and read about CANARES Factoryx."
      sections={sections}
    />
  );
}
