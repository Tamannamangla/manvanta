# Rork Live Snapshot (2026-12-09)

Captured from the live Rork deployment without modifying the original GitHub repository (`Tamannamangla/rork-manvanta-essentials-logo`) or the Rork project (`i9a5mvzrdkc2tsqpoq1m2`).

## Sources Captured
- **CMS Public Snapshot (`vmx2i8y0a`):** `https://manvanta-enquiry-api.rork.app/cms/public` -> `live-cms-public.json` (and split into `cms-split/cms-catalogue.json`, `cms-split/cms-details.json`, `cms-split/cms-site.json`; also synced into `web-manvanta-essentials/src/data/`).
  - Differences from `rork-original` (`vmwjqxjnb`):
    1. `acids-preservatives--acids-malic-acid`: `documents: ["COA"]`
    2. `site.redirects`: `[["/msvalidate.01", "/B4CE465E349E12967B3D3B39F0FAF778"]]`
- **CMS Version:** `https://manvanta-enquiry-api.rork.app/cms/version` -> `cms-version.json`
- **IndexNow State & Lastmod:** `https://manvanta-enquiry-api.rork.app/indexnow/status` & `/indexnow/lastmod` -> `indexnow-status.json`, `indexnow-lastmod.json`
- **Live Site Routes (`manvantaessentials.com`):** `sitemap.xml`, `sitemap-pages.xml`, `sitemap-locations.xml`, `llms.txt`, `llms-full.txt`, `robots.txt`

## Media & Assets
All 87 asset paths referenced in the live CMS (`vmx2i8y0a`) are `/images/...` files already present in `web-manvanta-essentials/public/images/` (298 total files across `public/` and `assets-src/`). Zero `/media/...` KV upload URLs were referenced in the live public CMS snapshot.

## Private Backend Data Not Exportable Without `/admin` Sign-In
The following data resides inside the Rork Cloudflare Durable Object (`CmsDb`) and KV (`CACHE`) and requires signing in as an authorised admin (`owner` role: `manthanmangla@gmail.com`) at `https://manvanta-essentials.rork.app/admin` to export via **Admins -> Download full backup** (`/admin/backup`):
- `enquiries`, `enquiry_events`, and uploaded enquiry attachments (`enqfile:*`)
- Live admin edits to `suppliers` / `product_suppliers` (note: initial seed supplier mappings are preserved in `web-manvanta-enquiry-api/suppliers.ts`)
- `admins`, `versions`, `activity`, unpublished (`published = 0`) products, KV `backup:*` daily backups, and any unlinked `/media/*` files uploaded directly in the media library
