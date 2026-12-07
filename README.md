# CANARES ERP — marketing website

The public marketing website for **CANARES ERP**, a manufacturing ERP and factory management platform:
18 modules and 109 features, positioned as _one intelligent operating system for your entire factory_.

The site is a standalone static website. It has **no connection** to the CANARES ERP application, its
APIs, its authentication or its database. The only outbound call it can make is the demo-request form, and only
to an endpoint you configure (see [Configuration](#configuration)).

---

## Contents

- [Stack](#stack)
- [Getting started](#getting-started)
- [Scripts](#scripts)
- [Project structure](#project-structure)
- [Pages](#pages)
- [Interactive experiences](#interactive-experiences)
- [Configuration](#configuration)
- [Demo request form](#demo-request-form)
- [SEO](#seo)
- [Accessibility and motion](#accessibility-and-motion)
- [Deployment](#deployment)
- [Assets and information to replace before launch](#assets-and-information-to-replace-before-launch)
- [Content rules](#content-rules)

---

## Stack

| Area | Choice |
| --- | --- |
| Framework | React 19 + TypeScript (strict) |
| Build | Vite 8, with a static prerender step for every route |
| Routing | React Router 8 (declarative mode) |
| Styling | Tailwind CSS 4 (CSS-first `@theme` tokens in `src/styles/index.css`) |
| Motion | GSAP 3 + ScrollTrigger (code-split into the pages that use it, disabled under reduced motion) and CSS animations |
| Icons | Lucide |
| Fonts | Archivo (variable, width axis) and IBM Plex Mono — self-hosted via Fontsource |

No analytics, tracking scripts, cookies or third-party font/CDN requests are included.

## Getting started

Requires **Node.js 22.22 or later** (see `.nvmrc`).

```bash
npm install
```

```bash
npm run dev
```

The development server runs at http://localhost:5173.

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Type-check, build the client bundle, build the server bundle, then prerender every route into `dist/` |
| `npm run preview` | Serve `dist/` locally |
| `npm run typecheck` | TypeScript check only |
| `node scripts/generate-brand-images.cjs` | Regenerate `public/og-image.png` and the PNG app icons (needs Playwright with Chromium) |

`npm run build` produces a complete static site in `dist/`: one `index.html` per route, `404.html`,
`sitemap.xml`, `robots.txt`, hashed assets and the files in `public/`.

## Project structure

```
public/                    Static files copied as-is (favicon, icons, OG image, web manifest)
scripts/
  prerender.mjs            Renders every route to static HTML with per-route <head> and JSON-LD;
                           writes sitemap.xml and robots.txt
  generate-brand-images.cjs  Regenerates the OG image and app icons from HTML templates
src/
  config/site.ts           Site name, product facts (18 / 109 / 21) and env-driven contact settings
  config/seo.ts            Title, description and indexability for every route
  content/                 All page copy and product data — modules, automations, lifecycle,
                           integrations, industries, navigation, homepage content
  components/
    layout/                Header (mega menus, mobile menu), footer, page hero, CTA band, legal layout
    ui/                    Logo, buttons, section headers, automation-type tags, status pills
    previews/              Recreated product interfaces (app frame, screens, mobile, permission matrix)
    visuals/               Signature interactives (Factory OS, automation flow, operations flow, …)
    sections/home/         The 14 homepage sections
  pages/                   One component per route (code-split)
  hooks/                   Reveal-on-scroll, reduced motion, in-view, document metadata
  layouts/SiteLayout.tsx   Skip link, header, main landmark, focus management, footer
  routes.tsx               Route table (shared by client, server render and prerender)
  entry-server.tsx         Server render entry used by the prerender script
  main.tsx                 Client entry: hydrates prerendered HTML
```

Copy and product data live in `src/content/`, separate from layout code, so wording can be revised
without touching components.

## Pages

| Route | Page |
| --- | --- |
| `/` | Homepage — hero, operational challenges, platform introduction, interactive lifecycle, 18 modules, automation, real-time visibility, product showcase, ecosystem, security, mobile, outcomes, final CTA |
| `/platform` | Platform architecture, material and information flow, end-to-end business flows, departments, role views |
| `/modules` | Directory of all 18 modules with category filter |
| `/modules/:slug` | 18 module detail pages — capabilities, benefits, automation, lifecycle position, related workflows, related modules |
| `/automation` | AI & Automation — the four automation types, 12 workflows step by step, reference table, where AI fits |
| `/industries` | Manufacturing segments and the capabilities relevant to each |
| `/integrations` | Tally, IndiaMART, WhatsApp, GST e-invoicing, email, supplier links, HR single sign-on, customer PO import |
| `/security` | 21 roles, permission model, administrative controls, approval governance |
| `/contact` | Book a demo — validated enquiry form and what to expect in the demo |
| `/privacy`, `/terms` | Privacy notice and website terms (require legal review — see below) |
| any other path | 404 page (`dist/404.html`, `noindex`) |

## Interactive experiences

| Experience | Where | Component |
| --- | --- | --- |
| **A — Factory OS** | Homepage lifecycle, Platform | `components/visuals/FactoryOS.tsx` — eight departments on a connected ring; select one (mouse, touch or arrow keys) to see its modules, inputs, handoffs and benefits. Optional guided tour. |
| **B — Product showcase** | Homepage | `components/sections/home/HomeShowcase.tsx` — tabbed, recreated CANARES ERP screens following one order through the system (live board, sales order, MRP run, production flow, inspections, stock). The visibility section adds the CEO dashboard, on-time delivery board, production meeting and department reports. |
| **C — Automation workflow** | Homepage, AI & Automation | `components/visuals/AutomationFlow.tsx` — 12 workflows animated step by step (including requirement → stock check → indent → approval → PO → supplier confirmation → receipt), each step labelled by actor and automation type, with a before/after comparison. |
| **D — Manufacturing operations** | Platform | `components/visuals/OperationsFlow.tsx` — plant floor plan where material moves between zones while each zone posts its record to the shared information bus. |

Every product interface on the site is a **coded recreation with illustrative sample data**, labelled
“Interface preview · illustrative sample data”. None are screenshots of a customer system.

## Configuration

Copy `.env.example` to `.env.local` and fill in only values that are confirmed. Never commit real
values; `.env` and `.env.*` (except `.env.example`) are git-ignored.

| Variable | Used for | Default |
| --- | --- | --- |
| `SITE_URL` | Canonical URLs, Open Graph URLs, JSON-LD, `sitemap.xml`, `robots.txt` (prerender step) | `https://canaressofttech.com` — **assumed from the repository name; confirm before launch** |
| `VITE_ENQUIRY_ENDPOINT` | Endpoint that receives demo requests (JSON `POST`) | empty — form shows “not connected” behaviour |
| `VITE_CONTACT_EMAIL` | Public sales email shown on the contact page and footer, and offered as a fallback | empty — not shown |
| `VITE_CONTACT_PHONE` | Public sales phone number | empty — not shown |

`VITE_*` values are compiled into the public JavaScript bundle. Use only public information there —
never API keys or secrets.

## Demo request form

`src/pages/ContactPage.tsx` collects name, company, business email, phone, industry, company size,
optional areas of interest, optional message and consent. It validates in the browser (required fields,
email and phone format, message length), shows an error summary that links to each field, and includes a
hidden honeypot field to discard automated submissions.

**Current limitation:** no submission endpoint exists yet, so by default **nothing is sent**. After
validation the visitor is told plainly that online submission is not connected; they can copy a formatted
summary of their request, or — if `VITE_CONTACT_EMAIL` is set — open it as a pre-filled email.

To connect the form, set `VITE_ENQUIRY_ENDPOINT` and rebuild. The form will `POST` JSON:

```json
{
  "name": "…", "company": "…", "email": "…", "phone": "…",
  "industry": "…", "companySize": "…", "interests": ["Supply Chain"],
  "message": "…", "consent": true,
  "source": "website-demo-request", "page": "https://…/contact", "submittedAt": "ISO-8601"
}
```

Any `2xx` response is treated as success; anything else shows an error and keeps the visitor’s input.
The endpoint must allow cross-origin `POST` requests from the website’s origin (CORS) and should apply its
own validation, rate limiting and spam protection. It must be a separate service (a form backend, CRM
web-to-lead endpoint or a small serverless function) — **do not point it at the ERP application or its
database.**

## SEO

- Every route is prerendered to static HTML, so content is available without JavaScript.
- Per-route `<title>`, meta description, canonical URL, `robots`, Open Graph and Twitter Card tags
  (configured in `src/config/seo.ts`; kept in sync on client-side navigation).
- JSON-LD: `Organization`, `WebSite`, `WebPage` / `ContactPage`, `BreadcrumbList`, and a
  `SoftwareApplication` description on the homepage. No ratings, reviews, prices or offers are claimed.
- `sitemap.xml` (28 indexable URLs) and `robots.txt` generated at build time from `SITE_URL`.
- `404.html` is `noindex`.
- Open Graph image: `public/og-image.png` (1200 × 630).
- Critical fonts are preloaded; each page is a separate code-split chunk, and GSAP is only downloaded by pages that animate with it.

## Accessibility and motion

- Semantic landmarks, one `h1` per page, ordered headings, skip link, and focus moved to the main
  content after navigation.
- Menus, tabs and toggles are keyboard operable (Escape closes menus; arrow keys move between tabs) with
  visible focus styles. While the mobile menu is open it locks scrolling and makes the page behind it
  inert; when closed, the menu itself is inert.
- Interactive visuals have text equivalents and `aria-live` detail panels; decorative graphics are hidden
  from assistive technology.
- Form fields have labels, `aria-invalid` and `aria-describedby` error messages, plus an error summary.
- `prefers-reduced-motion` disables scroll animation, autoplay and decorative motion; all content is
  visible immediately.
- Content stays fully visible if JavaScript is unavailable.

## Deployment

The output in `dist/` is a static site that can be hosted on any static host or CDN (for example
Netlify, Vercel, Cloudflare Pages, Amazon S3 + CloudFront, or nginx).

1. Set `SITE_URL` (and any confirmed `VITE_*` values) in the host’s build environment.
2. Build command: `npm run build`. Publish directory: `dist`.
3. Make sure the host serves `dist/<route>/index.html` for `/<route>` (the default on most static hosts)
   and uses `dist/404.html` for unknown paths with a `404` status.
4. Recommended: long-lived caching for `/assets/*` (file names are content-hashed) and short caching for
   HTML.

No deployment has been configured or performed from this repository, because hosting credentials and
the production domain have not been confirmed.

## Assets and information to replace before launch

| Item | Where | Notes |
| --- | --- | --- |
| **Official CANARES logo** | `src/components/ui/Logo.tsx`, `public/favicon.svg`, `public/*.png` | A typographic placeholder wordmark is used. Replace with the official artwork (every usage goes through `Logo.tsx`), then re-run `node scripts/generate-brand-images.cjs` or replace the PNGs. |
| **Product screenshots** | `src/components/previews/*` | Interfaces are coded recreations with sample data. Real (anonymised) screenshots can replace them or sit alongside them. |
| **Factory photography** | — | No photography is used. Licensed or original photography of real plants can be added to the hero and industry sections. |
| **Production domain** | `SITE_URL` | Assumed to be `https://canaressofttech.com`; confirm. |
| **Contact details** | `VITE_CONTACT_EMAIL`, `VITE_CONTACT_PHONE` | Not published until supplied. |
| **Enquiry endpoint** | `VITE_ENQUIRY_ENDPOINT` | Required for the form to send requests (see above). |
| **Legal review** | `src/pages/PrivacyPage.tsx`, `src/pages/TermsPage.tsx` | Drafted to describe the website accurately; the legal entity name, address, governing law and data-protection details must be added and reviewed by counsel. |
| **AI capabilities** | `src/pages/AutomationPage.tsx`, `src/content/automationKinds.ts` | The site states that AI-powered capabilities exist but deliberately does not name them. Confirm the specific features before describing them; no workflow on the site is labelled AI. |
| **Remaining features** | `src/content/modules.ts` | 97 named capabilities are described across the 18 modules; the site refers to the complete platform as 109 features. Add the remaining 12 when confirmed. |
| **Industry fit** | `src/content/industries.ts` | Segments describe where the documented capabilities apply; they are not claims of existing customers. Confirm with the product team. |
| **Integration details** | `src/content/integrations.ts` | Described as documented by the product team. Confirm scope (for example, Tally versions and the direction of each sync). |

## Content rules

The site follows these rules; please keep them when editing content:

- No customer names, logos, testimonials, case studies, certifications, partnerships, performance
  statistics or implementation results unless they are verified and approved.
- Automation is described by how it works — **scheduled**, **rule-based**, **human approval** or
  **AI-powered** — and ordinary rule-based or scheduled automation is never called AI.
- Sample data in interface previews must stay clearly labelled as illustrative.
- Do not invent contact details, endpoints or integrations.
