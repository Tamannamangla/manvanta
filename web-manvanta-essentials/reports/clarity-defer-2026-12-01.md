# Deferred Microsoft Clarity loading – results and 7-day monitoring (1 December 2026)

## What changed (live since 1 December)

- Microsoft Clarity (project zlgub9wbab) is still on every page. It now starts on the visitor's first tap, click, key press, mouse move or page scroll, or 4 seconds after the page has loaded, whichever comes first. Before, it started while the page was still loading.
- Google Analytics 4 (G-E6S23LDNYL) is unchanged and still loads straight away.
- Trade-off: a visit that leaves within about 4 seconds without touching the page is not recorded in Clarity, and the very first click may be missing from heatmaps.

## Before / after (Lighthouse mobile, same 30 slowest pages, 3 runs each, median run kept)

Before = live site just before the change. After = live site after the change, measured with nothing else running.

- Performance score (median): 77 → 83. 29 of 30 pages improved; /products dropped 1 point (77 → 76), within normal run-to-run noise.
- Largest Contentful Paint (median): 3.1 s → 1.4 s. On product pages 3.1 s → 1.4 s; on category pages 2.3 s → 1.6 s.
- Total Blocking Time (median): 755 ms → 706 ms (category pages 677 → 487 ms; product pages roughly unchanged at about 830 ms).
- Speed Index (median): 2.1 s → 1.4 s. First Contentful Paint: 1.17 s → 1.15 s (unchanged).
- Clarity's work while the page loads: about 420 ms per page → 0 ms. Clarity still runs, but after loading.
- All outside scripts while loading: 864 ms → 439 ms. What remains is Google Analytics.
- Google Analytics ran on 30 of 30 pages before and after, at the same cost (about 440 ms).

Per-page figures: `clarity-defer-2026-12-01.csv` and `.json`.

## What has been proven so far

- Live HTML on /, /why-manvanta, /products and a product page contains the new loader and no copy of the old one.
- Real browser tests on the live site:
  - no interaction: Clarity started about 4 s after load and sent its data
  - scrolling: Clarity started within about 30 ms of the scroll and sent its data
  - mobile tap: Clarity started and sent its data
  - the Clarity session cookie was set every time
- Google Analytics page_view and view_item fire with the channel labels (for example "Organic Social" for a LinkedIn link).
- Not yet proven: that recordings and heatmaps appear in the Clarity dashboard. This needs the owner to look (below). The Clarity export token stored for the site was refused by Clarity ("not authorised"), so it cannot be checked automatically yet.

## 7-day monitoring plan (2–8 December)

Compare each day with the same weekday of the previous week (24–30 November).

1. **Clarity is recording (owner, day 1 and day 3).** Clarity → Recordings: new sessions from today, which play back normally. Clarity → Heatmaps → a product page and /products: clicks and scroll depth appear.
2. **Clarity vs Google Analytics ratio (owner, daily, 2 minutes).**
   - Note Clarity Dashboard "Sessions" and GA4 Reports → Engagement → "Sessions" for the same day.
   - Last week's ratio is the baseline.
   - Expect a small drop, mainly from bounced visits shorter than 4 seconds.
3. **Google Analytics is unaffected (owner, daily).**
   - Page views, product views (view_item), enquiry and WhatsApp events stay in line with last week.
   - Realtime shows visits while you browse the site.
4. **Enquiries (owner, daily).** The count in the enquiry admin stays in line with last week. The website change cannot affect the forms; this is a safety net.
5. **Site errors (Rork, daily).** Visitor error log: no new errors mentioning Clarity.
6. **Speed (Rork, day 7).**
   - Rerun the 30-page Lighthouse check.
   - Look up Google's real-visitor data in PageSpeed Insights. It needs 28 days of traffic, so real-world gains will show gradually and may be too sparse for a small site.

**Roll back if:**

- Clarity sessions fall more than 25% relative to GA4 sessions for 3 days in a row
- recordings or heatmaps stop appearing
- GA4 or enquiry numbers fall in a way traffic does not explain

Rollback is one change: put back the previous Clarity snippet and publish. It takes a few minutes.

**Owner step to allow automatic Clarity checks:** Clarity → Settings → Data Export → Generate new API token, created by a project admin of project zlgub9wbab. Rork stores it as `CLARITY_API_TOKEN` and `scripts/clarity-insights.mjs` reads the daily counts (10 calls a day allowed).

## Change 2 – smaller page code (preview only, not published)

- Each page downloads 10–42% less JavaScript (compressed), 23% less on average. /why-manvanta, /tools and /contact are about 41% lighter; product and category pages are 10–22% lighter.
- Titles, descriptions, canonicals, structured data and H1s are identical on the 10 pages compared.
- On the preview: navigation check 45/45 clicks working, the compare dialog works, and in-site clicks show the correct titles.
- Saved as `patches/change-2-smaller-page-code.patch`. It is not in the live code and will not be published without approval.
