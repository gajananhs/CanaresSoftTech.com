import { Link } from 'react-router';
import { LegalPage, type LegalSection } from '../components/layout/LegalPage';
import { site } from '../config/site';

const sections: LegalSection[] = [
  {
    id: 'scope',
    title: 'What this notice covers',
    body: (
      <p>
        This notice explains how the {site.name} marketing website handles information about visitors. It covers this website only. The {site.name} application
        itself, and any agreement to use it, are governed separately.
      </p>
    ),
  },
  {
    id: 'browsing',
    title: 'Browsing the website',
    body: (
      <>
        <p>
          The website does not use analytics, advertising or tracking scripts, and it does not set cookies. Fonts and images are served from the website itself
          rather than from third-party services.
        </p>
        <p>
          Like any website, the server that hosts it may record standard technical information — such as IP address, browser type and the pages requested — in order
          to deliver pages and keep the service secure.
        </p>
      </>
    ),
  },
  {
    id: 'enquiries',
    title: 'Demo requests and enquiries',
    body: (
      <>
        <p>
          When you request a demo, we ask for your name, company, business email, phone number, industry, company size and, optionally, your areas of interest and a
          message. We use these details only to respond to your request and to arrange and prepare your demonstration.
        </p>
        <p>
          Details are sent only when you submit the form, and only to the enquiry service configured for this website. If online submission is not connected, nothing
          is sent: the form prepares your request so that you can choose to send it yourself.
        </p>
      </>
    ),
  },
  {
    id: 'sharing',
    title: 'Sharing',
    body: <p>We do not sell the information you provide, and we do not share it with third parties for their own marketing.</p>,
  },
  {
    id: 'rights',
    title: 'Your choices',
    body: (
      <p>
        You can ask us to access, correct or delete the details you have sent us, or ask us to stop contacting you, at any time. To do so, contact us through the{' '}
        <Link to="/contact" className="font-medium text-ink-950 underline underline-offset-2">
          Book a demo
        </Link>{' '}
        page{site.contact.email ? (
          <>
            {' '}
            or by email at{' '}
            <a href={`mailto:${site.contact.email}`} className="font-medium text-ink-950 underline underline-offset-2">
              {site.contact.email}
            </a>
          </>
        ) : null}
        .
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to this notice',
    body: <p>We may update this notice as the website changes. The current version is always published on this page.</p>,
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      crumb="Privacy"
      eyebrow="Privacy notice"
      title="How this website handles your information."
      lede="We collect only what you choose to send us, and we use it only to respond to your request."
      sections={sections}
    />
  );
}
