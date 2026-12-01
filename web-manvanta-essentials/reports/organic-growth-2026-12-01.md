# Organic growth and enquiries: what changed, 1 December 2026

## What changed on the live site

- **Product descriptions:** all 200 product pages have a sharper search description (130–160 characters, no duplicates). Titles, headings and addresses are unchanged.
- **Visit channel:** every visit is labelled as Organic Search, AI Assistant (ChatGPT, Perplexity, Gemini, Copilot, Claude and others), Organic Social, Paid, Referral, Email or Direct. The same rules are used everywhere: in Google Analytics, in the enquiry admin and in the LinkedIn links.
- **Enquiry admin:** every enquiry shows where the visitor came from, with a small channel badge in the list.
- **Events sent to Google Analytics:**
  - `generate_lead`: a quote, document request or WhatsApp enquiry, with `lead_type`
  - `whatsapp_click`
  - `view_item`: a product page view
  - `contact_click`: phone or email clicked
- **AI assistants:** llms.txt and llms-full.txt now describe all 16 ingredient supplier pages.
- **Navigation fix:** clicking a product from an ingredient, guide, industry or hub page used to crash into "Page not found" (direct visits and Google were unaffected). Fixed and checked live.

## How the channel reaches Google Analytics (tested live)

- Every visit carries two **visitor properties**, `traffic_channel` and `traffic_source_detail`. Google records them from the visit's second hit onward, so the very first page view of a visit shows "(not set)".
- Every event the site sends also carries **event values**, `session_channel` and `session_source_detail`. These are always present on enquiries, WhatsApp clicks, product views and contact clicks.

## Owner steps in Google Analytics (about 10 minutes)

1. Go to Admin → Custom definitions → Create custom dimension and add five dimensions:
   - User scope: `traffic_channel`, `traffic_source_detail`
   - Event scope: `session_channel`, `session_source_detail`, `lead_type`
2. Go to Admin → Events and mark `generate_lead` and `whatsapp_click` as key events.
3. Go to Admin → Channel groups → Create new channel group. Copy the default group, add a channel called "AI Assistant" with the condition source matches regex `chatgpt|openai|perplexity|gemini|copilot|claude|you\.com|meta\.ai|deepseek|grok|phind`, and drag it above Referral.

## How to measure improvement

- **Enquiries by channel:** in GA4 Explore, rows `session_channel`, metric `generate_lead` event count. Compare this with the channel badges in the enquiry admin.
- **Enquiry rate:** key events ÷ sessions per channel each month. This number matters more than traffic.
- **Search clicks:** re-check Search Console click-through for the pages below in 2–4 weeks (from about 15–29 December).
- **LinkedIn:** every post link carries `utm_campaign`. In GA4, filter `traffic_source_detail = linkedin` and break it down by campaign.

## LinkedIn

The pack is in `reports/social/`. It holds 36 posts from 8 December, the company page copy, the link convention and community advice. Post the link in the first comment.

## Title proposals for your approval (not applied)

These pages appear in Google often but get almost no clicks. The titles below are proposals only; nothing changes until you approve them.

- /guides/ip-vs-bp-vs-usp-grade (507 impressions, 0 clicks, position 8.5)
  - now: IP vs BP vs USP Grade Explained | Pharma Raw Materials India
  - proposed: IP vs BP vs USP Grade: Differences and When to Use Each
- /guides/food-preservatives-list-ins-numbers (478, 0, position 9.5)
  - now: Food Preservatives List with INS Numbers | Uses & Supplier India
  - proposed: Food Preservatives List: INS Numbers, Uses and Examples
- /guides/food-acids-compared (202, 0, position 10.8)
  - now: Citric vs Malic vs Lactic Acid | Food Acids Compared
  - proposed: Citric vs Malic vs Lactic Acid: Which Food Acid to Use
- /guides/sodium-benzoate-vs-potassium-sorbate (194, 0, position 15.6)
  - now: Sodium Benzoate vs Potassium Sorbate | Food Preservative Guide
  - proposed: Sodium Benzoate vs Potassium Sorbate: Which to Use and When
- /product/emulsifiers--admul-emulsifier-sponge-5306-cake-gel-for-sponges (131, 0, position 12.4). The current title is cut off in Google.
  - proposed: Admul Sponge 5306 Cake Gel Supplier in India | Manvanta
- /product/emulsifiers--myverol-18-04-dmg-distilled-monoglycerides. The current title is cut off in Google.
  - proposed: Myverol 18-04 Distilled Monoglycerides (DMG) Supplier India

## Built vs tested

**Tested live in a real browser:**
- channel labels for LinkedIn, ChatGPT, Perplexity and Google visits
- the visitor and event values on hits sent to Google Analytics
- the view_item and contact_click events
- product clicks from all page types (45 random clicks, 0 errors)
- all 80 redirects, 365 sitemap pages and 51,336 internal links

**Built, not tested live:**
- a real quote enquiry and its admin channel badge; no test enquiry was submitted, to keep your inbox clean
- the WhatsApp events
- the LinkedIn posts, which are written but not yet posted

**Repeatable checks:** run `node scripts/check-navigation.mjs` after any site change.
