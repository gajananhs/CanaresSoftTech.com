import { useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router';
import { AlertTriangle, Check, CheckCircle2, ClipboardCopy, Loader2, Mail, Phone, Send } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { site } from '../config/site';
import { industries } from '../content/industries';
import { moduleCategories } from '../content/modules';
import { cn } from '../lib/cn';

/* ------------------------------------------------------------------ */
/* Form model                                                          */
/* ------------------------------------------------------------------ */

const companySizes = ['1–50 employees', '51–200 employees', '201–500 employees', '501–1,000 employees', 'More than 1,000 employees'];

const industryOptions = [...industries.map((i) => i.name), 'Other manufacturing'];

interface FormValues {
  name: string;
  company: string;
  email: string;
  phone: string;
  industry: string;
  companySize: string;
  message: string;
  interests: string[];
  consent: boolean;
  /** Honeypot: hidden from people, left empty by them. */
  website: string;
}

type FieldName = 'name' | 'company' | 'email' | 'phone' | 'industry' | 'companySize' | 'message' | 'consent';
type Errors = Partial<Record<FieldName, string>>;
type Status = 'idle' | 'submitting' | 'success' | 'error' | 'not-connected';

const initialValues: FormValues = {
  name: '',
  company: '',
  email: '',
  phone: '',
  industry: '',
  companySize: '',
  message: '',
  interests: [],
  consent: false,
  website: '',
};

const fieldOrder: FieldName[] = ['name', 'company', 'email', 'phone', 'industry', 'companySize', 'message', 'consent'];

const fieldLabels: Record<FieldName, string> = {
  name: 'Full name',
  company: 'Company',
  email: 'Business email',
  phone: 'Phone',
  industry: 'Industry',
  companySize: 'Company size',
  message: 'Message',
  consent: 'Consent',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MESSAGE_MAX = 2000;

function validate(v: FormValues): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = 'Enter your full name.';
  if (v.company.trim().length < 2) e.company = 'Enter your company name.';
  if (!v.email.trim()) e.email = 'Enter your business email address.';
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Enter a valid email address, for example name@company.com.';
  const digits = v.phone.replace(/\D/g, '');
  if (!v.phone.trim()) e.phone = 'Enter a phone number so we can arrange the demo.';
  else if (!/^[+()\d\s.-]+$/.test(v.phone.trim()) || digits.length < 7 || digits.length > 15)
    e.phone = 'Enter a valid phone number, including the country code if outside India.';
  if (!v.industry) e.industry = 'Select the industry closest to yours.';
  if (!v.companySize) e.companySize = 'Select your company size.';
  if (v.message.length > MESSAGE_MAX) e.message = `Keep your message under ${MESSAGE_MAX.toLocaleString('en-IN')} characters.`;
  if (!v.consent) e.consent = 'Please confirm we may contact you about this enquiry.';
  return e;
}

function summarise(v: FormValues): string {
  return [
    'Demo request — CANARES Factoryx',
    '',
    `Name: ${v.name.trim()}`,
    `Company: ${v.company.trim()}`,
    `Email: ${v.email.trim()}`,
    `Phone: ${v.phone.trim()}`,
    `Industry: ${v.industry}`,
    `Company size: ${v.companySize}`,
    `Areas of interest: ${v.interests.length ? v.interests.join(', ') : 'Not specified'}`,
    '',
    'Message:',
    v.message.trim() || '(none)',
  ].join('\n');
}

/* ------------------------------------------------------------------ */
/* Field primitives                                                    */
/* ------------------------------------------------------------------ */

function FieldShell({
  id,
  label,
  error,
  hint,
  optional,
  className,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  optional?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label}
        {optional ? <span className="ml-1.5 font-normal text-steel-500">(optional)</span> : <span className="sr-only"> (required)</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-[0.8rem] text-steel-500">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}

function describedBy(id: string, error?: string, hint?: string) {
  return error ? `${id}-error` : hint ? `${id}-hint` : undefined;
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

const demoAgenda = [
  { title: 'Your operation first', text: 'A short conversation about your products, your plant and how work moves between departments today.' },
  { title: 'The connected lifecycle', text: 'How an order travels from engineering and planning through procurement, production, quality, dispatch and billing.' },
  { title: 'The modules that matter to you', text: 'A closer look at the modules and automation workflows most relevant to your processes.' },
  { title: 'Roles, mobile and integrations', text: 'Role-based access, the mobile experience on the shop floor and in the field, and the Tally connection.' },
];

const helpfulToHave = [
  'The products you make and how orders typically arrive',
  'The systems you use today — Tally, spreadsheets, other software',
  'The departments and approximate number of people who would use the system',
  'The two or three processes causing the most delay or rework',
];

export default function ContactPage() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [status, setStatus] = useState<Status>('idle');
  const [submitError, setSubmitError] = useState('');
  const [summary, setSummary] = useState('');
  const [copied, setCopied] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);

  const connected = site.enquiryEndpoint.length > 0;
  const contactEmail = site.contact.email;

  function update<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    const next = { ...values, [key]: value };
    setValues(next);
    if (touched[key as FieldName] || errors[key as FieldName]) {
      const fieldError = validate(next)[key as FieldName];
      setErrors((prev) => ({ ...prev, [key]: fieldError }));
    }
  }

  function onBlur(key: FieldName) {
    setTouched((t) => ({ ...t, [key]: true }));
    setErrors((prev) => ({ ...prev, [key]: validate(values)[key] }));
  }

  function toggleInterest(name: string) {
    update('interests', values.interests.includes(name) ? values.interests.filter((x) => x !== name) : [...values.interests, name]);
  }

  function focusResult() {
    requestAnimationFrame(() => resultRef.current?.focus());
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === 'submitting') return;

    const found = validate(values);
    setErrors(found);
    setTouched(Object.fromEntries(fieldOrder.map((f) => [f, true])));
    const firstInvalid = fieldOrder.find((f) => found[f]);
    if (firstInvalid) {
      setStatus('idle');
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    // Automated submissions fill the hidden field; acknowledge without sending.
    if (values.website) {
      setStatus('success');
      focusResult();
      return;
    }

    const text = summarise(values);
    setSummary(text);

    if (!connected) {
      setStatus('not-connected');
      focusResult();
      return;
    }

    setStatus('submitting');
    setSubmitError('');
    try {
      const res = await fetch(site.enquiryEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          company: values.company.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          industry: values.industry,
          companySize: values.companySize,
          interests: values.interests,
          message: values.message.trim(),
          consent: values.consent,
          source: 'website-demo-request',
          page: typeof window !== 'undefined' ? window.location.href : '',
          submittedAt: new Date().toISOString(),
        }),
      });
      if (!res.ok) throw new Error(`The server responded with status ${res.status}.`);
      setStatus('success');
      focusResult();
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'The request could not be completed.');
      setStatus('error');
      focusResult();
    }
  }

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setShowSummary(true);
    }
  }

  function resetForm() {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setStatus('idle');
    setSummary('');
    setShowSummary(false);
    requestAnimationFrame(() => formRef.current?.querySelector<HTMLInputElement>('input')?.focus());
  }

  const errorList = fieldOrder.filter((f) => errors[f] && touched[f]);
  const mailtoHref = contactEmail
    ? `mailto:${contactEmail}?subject=${encodeURIComponent(`Demo request — ${values.company.trim() || 'CANARES Factoryx'}`)}&body=${encodeURIComponent(summary)}`
    : '';

  const finished = status === 'success' || status === 'not-connected';

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Book a demo' }]}
        eyebrow="Book a demo"
        title="See CANARES Factoryx working on your factory’s processes."
        lede="Tell us about your plant and what you would like to see. We will shape the demonstration around your products, your departments and the workflows that matter to you."
      />

      <section className="bg-ivory py-16 sm:py-24" aria-label="Demo request">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Form column */}
          <div className="lg:col-span-7">
            <div className="rounded-[10px] border border-line bg-white p-6 shadow-card sm:p-10">
              {finished ? (
                <div ref={resultRef} tabIndex={-1} className="outline-none" aria-live="polite">
                  {status === 'success' ? (
                    <div>
                      <CheckCircle2 className="size-10 text-ok" aria-hidden="true" strokeWidth={1.6} />
                      <h2 className="heading-lg mt-6 text-ink-950">Thank you — your request has been sent.</h2>
                      <p className="mt-4 max-w-xl text-[1.02rem] leading-relaxed text-ink-700">
                        We have received your details and will be in touch to arrange a convenient time for your demonstration.
                      </p>
                      <button type="button" onClick={resetForm} className="btn btn-secondary mt-8">
                        <span>Send another request</span>
                      </button>
                    </div>
                  ) : (
                    <div>
                      <span className="inline-flex size-11 items-center justify-center rounded-full bg-warn-soft text-[#8a5a00]">
                        <AlertTriangle className="size-5" aria-hidden="true" />
                      </span>
                      <h2 className="heading-lg mt-6 text-ink-950">Your request is ready — online submission is not connected yet.</h2>
                      <p className="mt-4 max-w-xl text-[1.02rem] leading-relaxed text-ink-700">
                        This website cannot yet send enquiries directly, so your details have <strong>not</strong> been submitted.{' '}
                        {contactEmail
                          ? 'Send them to our team by email using the button below — your details are filled in for you.'
                          : 'Copy your request below and send it to your CANARES contact.'}
                      </p>
                      <div className="mt-8 flex flex-wrap gap-3">
                        {contactEmail && (
                          <a href={mailtoHref} className="btn btn-primary">
                            <span>Send by email</span>
                            <Mail className="size-4" aria-hidden="true" />
                          </a>
                        )}
                        <button type="button" onClick={copySummary} className={cn('btn', contactEmail ? 'btn-secondary' : 'btn-primary')}>
                          <span>{copied ? 'Copied' : 'Copy request details'}</span>
                          {copied ? <Check className="size-4" aria-hidden="true" /> : <ClipboardCopy className="size-4" aria-hidden="true" />}
                        </button>
                        <button type="button" onClick={() => setStatus('idle')} className="btn btn-secondary">
                          <span>Edit details</span>
                        </button>
                      </div>
                      <p className="sr-only" aria-live="polite">
                        {copied ? 'Request details copied to clipboard.' : ''}
                      </p>
                      <details className="mt-8 border-t border-line pt-5" open={showSummary} onToggle={(e) => setShowSummary((e.target as HTMLDetailsElement).open)}>
                        <summary className="cursor-pointer text-sm font-semibold text-ink-900">Show request details</summary>
                        <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-[4px] border border-line bg-ivory p-4 font-mono text-[0.78rem] leading-relaxed text-ink-800">{summary}</pre>
                      </details>
                    </div>
                  )}
                </div>
              ) : (
                <form ref={formRef} noValidate onSubmit={onSubmit} aria-labelledby="form-heading">
                  <h2 id="form-heading" className="heading-md text-ink-950">
                    Request a demonstration
                  </h2>
                  <p className="mt-2 text-sm text-ink-600">All fields are required unless marked optional.</p>

                  {errorList.length > 0 && (
                    <div ref={summaryRef} tabIndex={-1} role="alert" className="mt-6 rounded-[3px] border border-alert/40 bg-alert-soft p-4 outline-none focus-visible:ring-2 focus-visible:ring-alert">
                      <p className="text-sm font-semibold text-[#8e2620]">
                        Please check {errorList.length === 1 ? 'one field' : `${errorList.length} fields`} before sending:
                      </p>
                      <ul className="mt-2 space-y-1">
                        {errorList.map((f) => (
                          <li key={f}>
                            <a href={`#f-${f}`} className="text-sm text-[#8e2620] underline underline-offset-2">
                              {fieldLabels[f]}: {errors[f]}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="mt-8 grid gap-6 sm:grid-cols-2">
                    <FieldShell id="f-name" label={fieldLabels.name} error={touched.name ? errors.name : undefined}>
                      <input
                        id="f-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        className="field-input"
                        value={values.name}
                        onChange={(e) => update('name', e.target.value)}
                        onBlur={() => onBlur('name')}
                        aria-invalid={touched.name && errors.name ? true : undefined}
                        aria-describedby={describedBy('f-name', touched.name ? errors.name : undefined)}
                      />
                    </FieldShell>
                    <FieldShell id="f-company" label={fieldLabels.company} error={touched.company ? errors.company : undefined}>
                      <input
                        id="f-company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        required
                        className="field-input"
                        value={values.company}
                        onChange={(e) => update('company', e.target.value)}
                        onBlur={() => onBlur('company')}
                        aria-invalid={touched.company && errors.company ? true : undefined}
                        aria-describedby={describedBy('f-company', touched.company ? errors.company : undefined)}
                      />
                    </FieldShell>
                    <FieldShell id="f-email" label={fieldLabels.email} error={touched.email ? errors.email : undefined}>
                      <input
                        id="f-email"
                        name="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        required
                        className="field-input"
                        placeholder="name@company.com"
                        value={values.email}
                        onChange={(e) => update('email', e.target.value)}
                        onBlur={() => onBlur('email')}
                        aria-invalid={touched.email && errors.email ? true : undefined}
                        aria-describedby={describedBy('f-email', touched.email ? errors.email : undefined)}
                      />
                    </FieldShell>
                    <FieldShell id="f-phone" label={fieldLabels.phone} error={touched.phone ? errors.phone : undefined}>
                      <input
                        id="f-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        required
                        className="field-input"
                        placeholder="+91"
                        value={values.phone}
                        onChange={(e) => update('phone', e.target.value)}
                        onBlur={() => onBlur('phone')}
                        aria-invalid={touched.phone && errors.phone ? true : undefined}
                        aria-describedby={describedBy('f-phone', touched.phone ? errors.phone : undefined)}
                      />
                    </FieldShell>
                    <FieldShell id="f-industry" label={fieldLabels.industry} error={touched.industry ? errors.industry : undefined}>
                      <select
                        id="f-industry"
                        name="industry"
                        required
                        className="field-input appearance-none bg-[length:12px] bg-[right_0.9rem_center] bg-no-repeat pr-10"
                        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1.5l5 5 5-5' fill='none' stroke='%230c131a' stroke-width='1.5'/%3E%3C/svg%3E\")" }}
                        value={values.industry}
                        onChange={(e) => update('industry', e.target.value)}
                        onBlur={() => onBlur('industry')}
                        aria-invalid={touched.industry && errors.industry ? true : undefined}
                        aria-describedby={describedBy('f-industry', touched.industry ? errors.industry : undefined)}
                      >
                        <option value="">Select an industry</option>
                        {industryOptions.map((o) => (
                          <option key={o} value={o}>
                            {o}
                          </option>
                        ))}
                      </select>
                    </FieldShell>
                    <FieldShell id="f-companySize" label={fieldLabels.companySize} error={touched.companySize ? errors.companySize : undefined}>
                      <select
                        id="f-companySize"
                        name="companySize"
                        required
                        className="field-input appearance-none bg-[length:12px] bg-[right_0.9rem_center] bg-no-repeat pr-10"
                        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1.5l5 5 5-5' fill='none' stroke='%230c131a' stroke-width='1.5'/%3E%3C/svg%3E\")" }}
                        value={values.companySize}
                        onChange={(e) => update('companySize', e.target.value)}
                        onBlur={() => onBlur('companySize')}
                        aria-invalid={touched.companySize && errors.companySize ? true : undefined}
                        aria-describedby={describedBy('f-companySize', touched.companySize ? errors.companySize : undefined)}
                      >
                        <option value="">Select company size</option>
                        {companySizes.map((o) => (
                          <option key={o} value={o}>
                            {o}
                          </option>
                        ))}
                      </select>
                    </FieldShell>
                  </div>

                  <fieldset className="mt-8">
                    <legend className="field-label">
                      Areas of interest <span className="ml-1 font-normal text-steel-500">(optional)</span>
                    </legend>
                    <div className="mt-1 flex flex-wrap gap-2">
                      {moduleCategories.map((c) => {
                        const on = values.interests.includes(c.name);
                        return (
                          <label
                            key={c.id}
                            className={cn(
                              'relative inline-flex cursor-pointer select-none items-center gap-2 rounded-full border px-3.5 py-2 text-sm transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-signal/60',
                              on ? 'border-signal bg-signal-soft text-ink-950' : 'border-line-strong bg-white text-ink-800 hover:border-ink-900/50',
                            )}
                          >
                            <input type="checkbox" className="sr-only" checked={on} onChange={() => toggleInterest(c.name)} />
                            <span aria-hidden="true" className={cn('flex size-3.5 items-center justify-center rounded-[2px] border', on ? 'border-signal-600 bg-signal-600' : 'border-steel-400 bg-white')}>
                              {on && <Check className="size-2.5 text-white" strokeWidth={3} />}
                            </span>
                            {c.name}
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  <FieldShell
                    id="f-message"
                    label="What would you like to see?"
                    optional
                    className="mt-8"
                    error={touched.message ? errors.message : undefined}
                    hint="For example: your current challenges, the processes to focus on, or the systems you use today."
                  >
                    <textarea
                      id="f-message"
                      name="message"
                      rows={5}
                      maxLength={MESSAGE_MAX + 200}
                      className="field-input resize-y leading-relaxed"
                      value={values.message}
                      onChange={(e) => update('message', e.target.value)}
                      onBlur={() => onBlur('message')}
                      aria-invalid={touched.message && errors.message ? true : undefined}
                      aria-describedby={describedBy('f-message', touched.message ? errors.message : undefined, 'hint')}
                    />
                  </FieldShell>

                  {/* Honeypot — visually hidden and skipped by assistive technology */}
                  <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
                    <label htmlFor="f-website">Website</label>
                    <input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => update('website', e.target.value)} />
                  </div>

                  <div className="mt-8">
                    <label htmlFor="f-consent" className="flex cursor-pointer items-start gap-3">
                      <input
                        id="f-consent"
                        name="consent"
                        type="checkbox"
                        className="mt-1 size-4 shrink-0 accent-[#cf4a1e]"
                        checked={values.consent}
                        onChange={(e) => update('consent', e.target.checked)}
                        onBlur={() => onBlur('consent')}
                        aria-invalid={touched.consent && errors.consent ? true : undefined}
                        aria-describedby={describedBy('f-consent', touched.consent ? errors.consent : undefined)}
                      />
                      <span className="text-sm leading-relaxed text-ink-700">
                        I agree that CANARES may use these details to contact me about this demo request, as described in the{' '}
                        <Link to="/privacy" className="font-medium text-ink-950 underline underline-offset-2">
                          privacy notice
                        </Link>
                        .
                      </span>
                    </label>
                    {touched.consent && errors.consent && (
                      <p id="f-consent-error" className="field-error ml-7">
                        {errors.consent}
                      </p>
                    )}
                  </div>

                  {status === 'error' && (
                    <div ref={resultRef} tabIndex={-1} role="alert" className="mt-8 rounded-[3px] border border-alert/40 bg-alert-soft p-4 outline-none">
                      <p className="text-sm font-semibold text-[#8e2620]">Your request could not be sent.</p>
                      <p className="mt-1 text-sm text-[#8e2620]">
                        {submitError} Please try again{contactEmail ? (
                          <>
                            , or email us at{' '}
                            <a className="underline" href={`mailto:${contactEmail}`}>
                              {contactEmail}
                            </a>
                          </>
                        ) : null}
                        .
                      </p>
                    </div>
                  )}

                  <div className="mt-10 flex flex-col gap-5 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
                    <button type="submit" className="btn btn-primary justify-center sm:justify-start" disabled={status === 'submitting'} aria-disabled={status === 'submitting'}>
                      {status === 'submitting' ? (
                        <>
                          <span>Sending…</span>
                          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                        </>
                      ) : (
                        <>
                          <span>Request a demo</span>
                          <Send className="size-4" aria-hidden="true" />
                        </>
                      )}
                    </button>
                    {!connected && (
                      <p className="max-w-xs text-[0.8rem] leading-relaxed text-steel-500">
                        Online submission is not connected on this site yet. When you continue, we will prepare your request so you can send it
                        {contactEmail ? ' by email' : ' to our team'}.
                      </p>
                    )}
                  </div>
                  <p className="sr-only" aria-live="polite">
                    {status === 'submitting' ? 'Sending your request…' : ''}
                  </p>
                </form>
              )}
            </div>
          </div>

          {/* Context column */}
          <aside className="lg:col-span-5" aria-label="About the demo">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow text-signal-700">What to expect</p>
              <h2 className="heading-lg mt-5 text-ink-950">A demonstration shaped around your plant.</h2>
              <ol className="mt-8 space-y-6">
                {demoAgenda.map((a, i) => (
                  <li key={a.title} className="flex gap-5 border-t border-line-strong pt-5">
                    <span className="font-mono text-sm text-signal-700">{String(i + 1).padStart(2, '0')}</span>
                    <span>
                      <span className="block font-semibold text-ink-950">{a.title}</span>
                      <span className="mt-1 block text-[0.95rem] leading-relaxed text-ink-700">{a.text}</span>
                    </span>
                  </li>
                ))}
              </ol>

              <div className="relative mt-12 overflow-hidden rounded-[8px] border border-line bg-white p-7 shadow-card">
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-signal" />
                <p className="label-mono text-steel-500">Helpful to have ready</p>
                <ul className="mt-5 divide-y divide-line border-t border-line">
                  {helpfulToHave.map((h) => (
                    <li key={h} className="flex gap-3 py-3 text-[0.95rem] leading-relaxed text-ink-800">
                      <span className="mt-[0.62rem] h-px w-3 shrink-0 bg-signal" aria-hidden="true" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              {(site.contact.email || site.contact.phone) && (
                <div className="mt-10">
                  <p className="label-mono text-steel-500">Prefer to talk directly?</p>
                  <ul className="mt-4 space-y-3">
                    {site.contact.email && (
                      <li>
                        <a href={`mailto:${site.contact.email}`} className="inline-flex items-center gap-3 text-lg font-semibold text-ink-950 hover:text-signal-700">
                          <Mail className="size-5 text-signal-700" aria-hidden="true" />
                          {site.contact.email}
                        </a>
                      </li>
                    )}
                    {site.contact.phone && (
                      <li>
                        <a href={`tel:${site.contact.phone.replace(/[^+\d]/g, '')}`} className="inline-flex items-center gap-3 text-lg font-semibold text-ink-950 hover:text-signal-700">
                          <Phone className="size-5 text-signal-700" aria-hidden="true" />
                          {site.contact.phone}
                        </a>
                      </li>
                    )}
                  </ul>
                </div>
              )}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
