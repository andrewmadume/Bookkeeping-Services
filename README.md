# Bookkeeping Services

Responsive React, TypeScript and Vite website for professional bookkeeping and financial administration.

## Develop and verify

Requires Node.js 22 or later.

```sh
npm ci
npm run dev
npm run check
npm test
npm run build
```

The build produces `dist/`, including entry points for the main pages and all 12 resource articles, SEO metadata, a sitemap, robots.txt and a 404 page. Canonical URLs and sitemap entries use `VITE_SITE_URL`.

## Cloudflare Pages hosting

Connect this GitHub repository to a Cloudflare Pages project. Use production branch `main`, build command `npm run build`, output directory `dist`, and Node.js 22. The root `functions/` directory supplies the same-origin `/api/enquiry` endpoint. Git integration deploys future pushes automatically.

Set `VITE_SITE_URL` to the verified production origin. Other public business settings are documented in `.env.example` and `src/config.ts`. Package prices remain “Request a quote” until verified values are configured. Missing phone, WhatsApp, email, address, operating hours and social links are deliberately not invented. WhatsApp links include a selected service or package once a valid number is configured.

### Enquiry delivery

Configure **server-side secrets** `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL` and `ENQUIRY_FROM_EMAIL`. Use a sender domain verified with the email provider. Never use a `VITE_` prefix for secrets. The endpoint validates inputs, consent, service selections, honeypot and minimum form completion time, checks request origin, limits request size, and returns success only after the email provider accepts a message. Optional `ENQUIRY_RATE_LIMIT` binding enables Cloudflare rate limiting. No financial documents, banking credentials or payment card details are requested or stored.

Before activating delivery, supply the business legal identity, jurisdiction, privacy contact and retention policy, review the privacy notice, and restrict access to the recipient inbox. Email delivery remains explicitly unavailable until configured. No frontend-only success is shown.

## Content and scope

All eight main pages, a privacy page, 12 educational articles, package comparison, resource search/filtering, mobile navigation and 404 are included. Testimonials are clearly marked placeholders. No unverified history, credentials, ratings, prices or financial statistics are published. Reports are distinguished from audited or certified statements. Tax material is general recordkeeping education; regulated services require an authorised provider.

## Assets

Photography is loaded from Unsplash; typography from Google Fonts (DM Sans and Manrope). The brand mark and social graphic are local SVG assets. No analytics or advertising trackers are added.

## Deployment checks

CI runs TypeScript checks, validation tests and a production build on pushes and pull requests. Cloudflare Pages Git integration controls production publication. A deployment is not verified until its public HTTPS URL loads and its routes and assets are checked.
