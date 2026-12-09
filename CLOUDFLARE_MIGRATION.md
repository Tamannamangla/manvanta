# Self-Hosted Cloudflare Migration Guide (Off Rork)

This repository (`Tamannamangla/manvanta`) is configured to run independently on your own **Cloudflare** account with **Direct Google OAuth 2.0** (no `rork.app`, `rork.live`, or `api.rork.com` dependencies).

Access to `/admin` uses **Continue with Google** (Direct Google OAuth 2.0, no separate password) and is permanently locked in server code ([`web-manvanta-enquiry-api/cms.ts`](web-manvanta-enquiry-api/cms.ts)) to only these 4 owner accounts (adding, editing, or removing admins is disabled):
- `manthanmangla@gmail.com`
- `manglastamanna@gmail.com`
- `manglasmanthan123@gmail.com`
- `manthan@manvantaessentials.com`

---

## Prerequisites
- **Node.js `>= 22.12.0`** (Wrangler v4 requires Node 22.12+; e.g. `nvm install 22 && nvm use 22`)
- A **Cloudflare account** (`npx wrangler login`)
- A **Google Cloud project** (for OAuth 2.0 Web Client credentials)

---

## Step 1: Create Google Cloud OAuth 2.0 Credentials
1. Go to [Google Cloud Console → APIs & Services → Credentials](https://console.cloud.google.com/apis/credentials).
2. Configure the **OAuth consent screen** (External or Internal; if in Testing mode, add `manthanmangla@gmail.com`, `manglastamanna@gmail.com`, `manglasmanthan123@gmail.com`, and `manthan@manvantaessentials.com` as test users, or publish the app).
3. Click **Create Credentials → OAuth client ID → Web application**.
4. Add **Authorized redirect URIs**:
   - `https://manvantaessentials.com/auth/callback`
   - `http://localhost:8080/auth/callback` (optional, for local testing)
   - Also add `https://<your-frontend-worker>.workers.dev/auth/callback` if testing before DNS cutover.
5. Copy the **Client ID** and **Client Secret**.

---

## Step 2: Deploy the API Worker (`web-manvanta-enquiry-api`)
1. Create a KV namespace in Cloudflare:
   ```bash
   cd web-manvanta-enquiry-api
   npx wrangler kv namespace create CACHE
   ```
   Put the returned `id` into `web-manvanta-enquiry-api/wrangler.jsonc` under `"kv_namespaces": [{ "binding": "CACHE", "id": "<YOUR_KV_ID>" }]`.
2. Set the required Worker secrets (you will be prompted to paste each value):
   ```bash
   npx wrangler secret put GOOGLE_CLIENT_ID
   npx wrangler secret put GOOGLE_CLIENT_SECRET
   npx wrangler secret put ADMIN_JWT_SECRET       # Generate e.g. with: openssl rand -hex 32
   ```
3. Set optional secrets / vars:
   ```bash
   npx wrangler secret put RESEND_API_KEY         # Recommended for reliable enquiry emails
   npx wrangler secret put ENQUIRY_EMAIL_TO       # e.g. manthan@manvantaessentials.com
   npx wrangler secret put CLARITY_API_TOKEN      # Microsoft Clarity Data Export API token
   npx wrangler secret put ALLOWED_ORIGINS        # Optional comma-separated extra origins (e.g. https://manvanta-essentials.yourname.workers.dev)
   ```
4. Deploy the API Worker:
   ```bash
   npm run deploy
   ```
5. Bind a custom domain (recommended: **`api.manvantaessentials.com`**) in Cloudflare Dashboard → Workers & Pages → `manvanta-enquiry-api` → Settings → Domains & Routes.
   - *(If deploying to `*.workers.dev` first without `api.manvantaessentials.com`, build the frontend with `VITE_API_URL=https://manvanta-enquiry-api.<your-subdomain>.workers.dev`.)*

---

## Step 3: Deploy the Website Worker (`web-manvanta-essentials`)
1. Build and deploy:
   ```bash
   cd ../web-manvanta-essentials
   npm install   # or bun install
   npm run deploy
   ```
   *(To point to a custom API URL other than `https://api.manvantaessentials.com`, run `VITE_API_URL=https://... npm run deploy`.)*
2. Bind **`manvantaessentials.com`** and **`www.manvantaessentials.com`** to `manvanta-essentials` in Cloudflare Dashboard → Workers & Pages → `manvanta-essentials` → Settings → Domains & Routes.

---

## Step 4: Cut Over DNS (Hostinger → Cloudflare)
1. Add `manvantaessentials.com` as a site in Cloudflare DNS (or point A/CNAME records in Hostinger away from `domains.rork.app` to Cloudflare as instructed when adding the Custom Domains to your Workers).
2. Remove the old `domains.rork.app` DNS record once Cloudflare Custom Domains show **Active**.

---

## Step 5: Import the Saved Catalogue & Suppliers
1. Open `https://manvantaessentials.com/admin`.
2. Click **Continue with Google** and sign in with any of the 4 locked owner accounts (`manthanmangla@gmail.com`, `manglastamanna@gmail.com`, `manglasmanthan123@gmail.com`, or `manthan@manvantaessentials.com`).
3. On the one-time setup screen, click **"Copy the catalogue into the admin"**.
   - This imports the latest synced snapshot (`vmx2i8y0a` from `rork-snapshots/2026-12-09/live-cms-public.json`: 13 categories, 200 products, guides, settings, redirects) into your Cloudflare Durable Object and automatically links all confidential supplier mappings from `web-manvanta-enquiry-api/suppliers.ts`.
4. *(Optional)* If you can still sign into the old Rork admin (`https://manvanta-essentials.rork.app/admin`) with `manthanmangla@gmail.com` before shutting down Rork, download `/admin/backup` (`Admins → Download full backup`) to preserve historical enquiries and activity logs.
