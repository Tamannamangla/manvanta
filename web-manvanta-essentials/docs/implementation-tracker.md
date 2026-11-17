# Implementation tracker

Last updated: 17 Nov 2026. One place for what is done, what is waiting and how we measure results. Update the numbers monthly.

## 1. Completed (live on manvantaessentials.com)

- Admin CMS with products, categories, SEO, redirects, enquiries, media, suppliers (private), settings.
- 288 pages pre-built for Google; 64 permanent redirects; sitemap; IndexNow pings after each publish.
- Organisation, Product, Breadcrumb, FAQ and Collection structured data. Product data now includes INS, grade, pack, purity, form, origin and applications when filled.
- robots.txt allows search and AI crawlers; /admin blocked. llms.txt and Q&A for AI assistants.
- GA4 (G-E6S23LDNYL) on public pages only.
- Enquiries saved in the admin even if email fails; source tracking labels AI assistants (ChatGPT, Perplexity, Gemini, Copilot, Claude, You.com, Meta AI, DeepSeek).
- **17 Nov 2026 release:**
  - New product fields in the admin: Purity / assay, Physical form, Documents available on request (tick list). Shown on product pages only when filled.
  - Data completeness score on every product, a "missing data" filter and a "Missing data (CSV)" download in Admin → Products.
  - Product finder page: 1.66 MB → 0.85 MB (about 50 KB compressed); small thumbnails for the product list; about 26 MB of unused images removed.
  - 3D jar loads after the page is ready (and not at all on slow or data-saver connections).
  - All 288 meta descriptions now 160 characters or fewer.
  - "Documents" on product pages now says "On request" unless you tick specific documents (it used to say "Spec sheet & COA" on every product).

## 2. Pending (needs you)

| Item | What to do | Status |
|---|---|---|
| Product data | Fill purity, form, pack size, documents, specs from your COAs/TDS. Start with the 20 grades in `listings/b2b-marketplaces.md`. | Average completeness 44% |
| Email relay | Admin → Settings → Enquiry email → "Send test email", then click the activation link FormSubmit sends. The 17 Nov test enquiry was **saved** but the email was refused ("Rate limit exceeded"). | Waiting |
| Confirm AI test enquiry | Admin → Enquiries: find "TEST - AI tracking check" (17 Nov). Its source should read "AI assistant (ChatGPT…)". Then mark it Closed. | Waiting |
| Google Business Profile | See `listings/google-business-profile.md` (check eligibility first). | Not started |
| IndiaMART, TradeIndia, ExportersIndia, JustDial | See `listings/b2b-marketplaces.md`. One profile each. | Not started |
| Bing Webmaster Tools | Sign in with Microsoft, import from Google Search Console. | Not started |
| Search Console | Resubmit sitemap https://manvantaessentials.com/sitemap.xml. | Not started |
| Export | Answer the questions in `export-readiness-plan.md` section 3. | Planning only |
| First catalogue edit | Sign in at https://manvanta-essentials.rork.app/admin, edit one product, ask me to republish. | Waiting |

## 3. Technical issues

- three.js (3D jar) is still a 986 KB file, now loaded late. Option: replace with a still image on phones if mobile scores stay low.
- Product detail data (183 KB) loads on every page; can be split per family later.
- Admin product images use the admin server address in structured data; fine for Google, revisit if images move.

## 4. Missing product data (from `product-data-completeness.csv`, 200 products)

| Field | Products missing it |
|---|---|
| Purity / assay | 200 |
| Physical form | 200 |
| Documents available | 200 |
| Pack size | 184 |
| Grades / forms list | 168 |
| Product photo (own) | 115 |
| Specifications | 113 |
| Country of origin | 97 |
| Description | 6 |

Regenerate: `bun scripts/product-completeness.ts` (or use the admin CSV button for live data).

## 5. External listings

| Platform | Profile URL | Date live | Products listed | Leads / month |
|---|---|---|---|---|
| Google Business Profile | | | | |
| IndiaMART | | | | |
| TradeIndia | | | | |
| ExportersIndia | | | | |
| JustDial | | | | |
| LinkedIn company page | | | | |

## 6. Search visibility (monthly, from Search Console)

| Month | Clicks | Impressions | Avg position | Pages indexed | Top query |
|---|---|---|---|---|---|
| Nov 2026 | | | | | |

## 7. AI mentions and citations

Use `ai-visibility-benchmark.csv` (50 questions). Ask each in ChatGPT, Perplexity, Gemini and Google AI Mode once a month; record mentioned / cited / page cited.

| Month | Questions tested | Mentioned | Cited with link | Notes |
|---|---|---|---|---|
| Nov 2026 (baseline) | 3 (web index spot check only) | 1 (job ads only) | 0 | Competitors that rank show purity, pack size, MOQ and documents. |

## 8. Qualified enquiries (from Admin → Enquiries)

| Month | Total | Real buyers | From Google | From AI assistants | From IndiaMART etc. | Converted |
|---|---|---|---|---|---|---|
| Nov 2026 | | | | | | |
