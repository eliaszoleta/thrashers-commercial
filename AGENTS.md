# Project notes

- Website for Legacy Sisters Southern Cleaning Solutions (owners Lisa Thrasher and Michelle Roden, two
  sisters; it was "Thrasher's Commercial Cleaning" until the owners renamed it on 2026-12-09 -- the repo
  name and the Clean Estimator request still say Thrasher's), live at legacysisterssoutherncleaningsolutions.com,
  serving Erin, Clarksville, Dickson, Dover, Waverly, McEwen and Cumberland City, Tennessee.
  Clean Estimator "Starter" website plan (quote form + email alerts; no AI chatbot).
  Standalone; edit it directly in this repo.
- Built from the same template as our other cleaning-client sites (Charismagick, Suds, Cleaning Sister).
- Business details (phone, email, address, owners, towns) live in `BUSINESS_INFO` / `SERVICE_TOWNS` in
  `src/lib/business-data.ts`.
- **Only state what the owners gave us** on their application (Dec 6, 2026): name, owners, "2 sisters
  cleaning newly built homes", phone, email, street address, services and towns. No prices, years in
  business, licensed/insured claims, reviews or quotes from the owners -- add them only once confirmed.
- Address: 267 Limekiln Rd, Erin, TN 37061 (owners' change request, 2026-12-09; it was 311 H and K Drive
  with no town). Shown in the footer and on Contact, and in the LocalBusiness schema with town and ZIP.
- **Name:** the owners typed "legacy sister southern cleaning solution"; the site uses "Legacy Sisters
  Southern Cleaning Solutions" to match their domain. "Legacy Sisters" is the short form in page titles.
- **Picture of the two sisters:** the owners asked for "a picture with two red headed sisters" (2026-12-09).
  The illustration of the two of them supplied that day (transparent background) is used in two sizes:
  - **the site logo** (`public/images/legacy-sisters-logo.webp`, 320px wide), beside the "Legacy Sisters /
    Southern Cleaning Solutions" wordmark in the header (Elias's call, 2026-12-09). In the footer it sits on a
    white tile above the wordmark, so the teal shirts read on the dark green. The favicon is still the "L"
    monogram, since the illustration is unreadable at 16px.
  - **the About page hero image** (`public/images/legacy-sisters-owners-illustration.webp`, 1200x737, on white).
  It was briefly inset over the home page hero photo; that was taken out, and the "Move-in ready" badge is back.
- Calls only: the application didn't say the number takes texts, so there's no SMS link.
- Logo: `SiteNavigation.tsx`'s `Logo` is the sisters illustration + text wordmark (see Picture of the two
  sisters below). `public/favicon.svg` is an "L" monogram.
- No reviews yet -- `TESTIMONIALS` is intentionally empty. Don't invent testimonials.

## Services

- New Construction Cleaning leads (it's how the owners describe the business), then the seven services
  they ticked: Commercial, House, Apartment, Carpet, Tile & Grout, Dryer Vent. **No air duct cleaning**:
  dropped at the owners' request on 2026-12-09 (they ticked it on the application). Its old URL
  `/services/air-duct-cleaning` 301s to `/services`. New construction cleaning still covers windows and
  drywall dust (and wiping vent covers and returns, which is surface cleaning, not duct cleaning).
- Cards: `CORE_SPECIALTIES` in `business-data.ts`. Pages: `SERVICE_PAGES` in `src/lib/seo-content.ts`
  → `/services/:slug`. Town pages: `AREA_PAGES` (same file) → `/service-areas/:slug`. Both are added
  to the sitemap automatically. The quote form's service list is `SERVICE_OPTIONS` in
  `QuoteRequestForm.tsx` (its size / "how often" vs "when" questions change per service).

## Design

- Deep pine green primary + warm copper accent on a cool off-white background (`src/styles.css`),
  DM Sans everywhere ("DM Sans", Helvetica, Arial, sans-serif; client's choice, 2026-12-07, replacing
  Archivo + Source Sans 3), squarer corners (0.6rem radius) than the other client sites
  for a sturdier, job-site feel. `DecorGrid` (a faint blueprint grid, `SeoSections.tsx`) is this site's
  decorative motif, a nod to the new-construction work.

## SEO

- Site URL for canonical tags, Open Graph, JSON-LD and the sitemap comes from `SITE_URL` (Vercel env var)
  or, if unset, Vercel's production domain. After connecting a custom domain, redeploy once.
- Per-page tags come from `pageHead()` in `src/lib/seo.ts`; site-wide LocalBusiness schema lives in
  `src/routes/__root.tsx`. `/sitemap.xml` and `/robots.txt` are server routes in `src/routes/`.

## Leads

- The quote form posts to `/api/quote` (`src/routes/api.quote.ts`), which sends the lead, server to server, to
  Clean Estimator's `https://www.cleanestimator.com/api/website-lead`. That endpoint emails the owners
  (the email on the business's website request) every answer from the form, reply-to the visitor
  (cleaning-quote-estimator `backend/src/routes/websiteLead.js`). No keys live in this repo.
- **It finds the business by this site's address**: the Sample Site URL, Live website or chosen domain saved on
  the request in Clean Estimator's Admin > Request must match the host the site is served from (with or
  without `www.`). So once the site is on its real domain, put that domain in "Live website". For an address
  that isn't saved there, set `CLEAN_ESTIMATOR_SITE_ID` (the request's id) in Vercel.
- Optional: also forward to a GoHighLevel Inbound Webhook by setting `GHL_QUOTE_WEBHOOK_URL` in Vercel.
- The visitor sees success if either one took the lead; otherwise the form asks them to call or email.

## Copy rule: no "two sisters" outside About

- Since 2026-12-07 (our call): only the About page says the business is two sisters. Everywhere else
  (home, services, areas, footer tagline, meta descriptions) it's a "locally owned team" run by
  owners Lisa and Michelle. The business can have employees, and copy that reads as two people doing
  every service themselves undersells it. Naming the owners is fine; "two sisters" and "the owners do
  the work" are not.

## Photos

- All photos are generic stock images from the pool shared across our cleaning-client sites (none are
  another client's own job photos); swap in real job photos when the owners send them. The New
  Construction (`new-construction-job-site-...`), Tile & Grout and Dryer Vent photos were
  supplied on 2026-12-07 to replace mismatched ones; the old finished-kitchen photo
  (`new-construction-cleaning-clarksville-tn.jpg`) is still used on the home page "From Job Site to
  Move-In Ready" block and the About page.
- The home page "Our Work" gallery (`WORK_GALLERY`) is empty on purpose -- it labels each photo with a
  town, so it's only for real job photos. It renders once it has entries (photos in `public/gallery/`).
- Keep uploads under ~1600px wide and use town-specific names/alt text.

## Local development

- `bun install`, then `bun run build`. The dev server (`bun run dev`) currently fails with a
  `@leadconnector/vite-tanstack-config` "unsupported server-functions-handler transform" error against
  the locked `@tanstack/start-server-core` -- a template issue, not this site's code; the production
  build is unaffected. To check pages locally, serve `.vercel/output` (static files + the
  `functions/__server.func/index.mjs` fetch handler).
