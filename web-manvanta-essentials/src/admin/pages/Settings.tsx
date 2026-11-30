import { useState } from "react";
import { ArrowUpRight, BarChart3, Search } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { SiteSettings } from "@/data/cms";
import { CONTACT } from "@/data/products";
import { api, errorText } from "../api";
import { useAdmin, useUnsaved } from "../context";
import { Field, PageHeader, Panel } from "../ui";
import EmailPanel from "./EmailPanel";
import IndexNowPanel from "./IndexNowPanel";

type Form = { ga4: string; gtm: string; clarity: string; bing: string; phone: string; email: string; addressLine1: string; addressLine2: string; reply: string };

const fromSettings = (s: SiteSettings): Form => ({
  ga4: s.ga4 ?? "",
  gtm: s.gtm ?? "",
  clarity: s.clarity ?? "",
  bing: s.bing ?? "",
  phone: s.contact?.phone ?? "",
  email: s.contact?.email ?? "",
  addressLine1: s.contact?.addressLine1 ?? "",
  addressLine2: s.contact?.addressLine2 ?? "",
  reply: s.contact?.reply ?? "",
});

export default function Settings() {
  const { state, isOwner, refresh } = useAdmin();
  const initial = fromSettings(state.site.settings);
  const [f, setF] = useState<Form>(initial);
  const [saving, setSaving] = useState(false);
  const dirty = JSON.stringify(f) !== JSON.stringify(initial);
  useUnsaved(dirty && !saving);
  const set = (k: keyof Form, v: string) => setF((x) => ({ ...x, [k]: v }));
  const disabled = !isOwner;
  const gaValid = !f.ga4.trim() || /^G-[A-Z0-9]{4,16}$/i.test(f.ga4.trim());
  const gtmValid = !f.gtm.trim() || /^GTM-[A-Z0-9]{4,16}$/i.test(f.gtm.trim());
  const clarityValid = !f.clarity.trim() || /^[a-z0-9]{6,24}$/i.test(f.clarity.trim());
  const bingValid = !f.bing.trim() || (/^[A-Za-z0-9+/=]{8,120}$/.test(f.bing.trim()) && !/\s/.test(f.bing.trim()));
  const defaults = { phone: CONTACT.phone, email: CONTACT.email, addressLine1: CONTACT.addressLines[0], addressLine2: CONTACT.addressLines[1], reply: CONTACT.reply };

  const save = async () => {
    if (!!f.addressLine1.trim() !== !!f.addressLine2.trim()) return toast.error("Fill in both address lines, or leave both empty.");
    if (!gaValid) return toast.error("The Measurement ID looks like G-XXXXXXXXXX.");
    if (!gtmValid) return toast.error("The Tag Manager ID looks like GTM-XXXXXX.");
    if (!clarityValid) return toast.error("The Clarity ID is the short code shown by clarity.microsoft.com.");
    if (!bingValid) return toast.error("The Bing verification code is one long code with no spaces, from Bing Webmaster Tools.");
    setSaving(true);
    try {
      const t = (v: string) => v.trim();
      await api("PUT", "/admin/settings", {
        ga4: t(f.ga4).toUpperCase(),
        gtm: t(f.gtm).toUpperCase(),
        clarity: t(f.clarity).toLowerCase(),
        bing: t(f.bing),
        contact: { phone: t(f.phone), email: t(f.email), addressLine1: t(f.addressLine1), addressLine2: t(f.addressLine2), reply: t(f.reply) },
      });
      await refresh();
      toast.success("Settings saved. Visitors see the change within a minute.");
    } catch (e) {
      toast.error(errorText(e));
    } finally {
      setSaving(false);
    }
  };

  const ga = f.ga4.trim().toUpperCase();
  const clarity = f.clarity.trim().toLowerCase();

  return (
    <>
      <PageHeader eyebrow="Account" title="Settings" description="Analytics and the business details shown across the website. Only the owner can change these." />
      <div className="grid max-w-4xl gap-5">
        <Panel title="Google Analytics 4" description="Loads on public pages only, never on the admin.">
          <div className="grid gap-4 sm:grid-cols-[minmax(0,320px)_1fr] sm:items-start">
            <Field label="Measurement ID" hint={gaValid ? "Empty switches analytics off." : <span className="text-[#b4232a]">Should look like G-XXXXXXXXXX</span>}>
              <Input value={f.ga4} disabled={disabled} onChange={(e) => set("ga4", e.target.value)} placeholder="G-XXXXXXXXXX" className="font-mono uppercase" />
            </Field>
            <div className="flex flex-wrap gap-2 sm:pt-6">
              <Button asChild variant="outline" size="sm">
                <a href="https://analytics.google.com/analytics/web/" target="_blank" rel="noreferrer">
                  <BarChart3 className="h-3.5 w-3.5" /> Open Analytics <ArrowUpRight className="h-3 w-3" />
                </a>
              </Button>
              <Button asChild variant="outline" size="sm">
                <a href="https://search.google.com/search-console?resource_id=sc-domain%3Amanvantaessentials.com" target="_blank" rel="noreferrer">
                  <Search className="h-3.5 w-3.5" /> Open Search Console <ArrowUpRight className="h-3 w-3" />
                </a>
              </Button>
            </div>
          </div>
          <p className="mt-3 text-xs text-[#7d8fa0]">
            {ga && gaValid ? (
              <>
                Tracking with <span className="font-mono">{ga}</span>. Quotation requests are recorded as the “generate_lead” event, so you can mark them as key events in Analytics.
              </>
            ) : (
              "Analytics is off."
            )}
          </p>
        </Panel>

        <Panel title="Other tracking tools" description="All optional. Each loads on public pages only, never on the admin, and only after the page has finished loading.">
          <div className="grid gap-4">
            <Field
              label="Google Tag Manager container ID"
              hint={gtmValid ? "Only needed if you plan to manage marketing tags later. Leave empty otherwise." : <span className="text-[#b4232a]">Should look like GTM-XXXXXX</span>}
            >
              <Input value={f.gtm} disabled={disabled} onChange={(e) => set("gtm", e.target.value)} placeholder="GTM-XXXXXX" className="font-mono uppercase" />
            </Field>
            <Field
              label="Microsoft Clarity project ID"
              hint={
                clarityValid ? (
                  clarity ? (
                    <>Heatmaps and recordings at{" "}<a className="underline" href="https://clarity.microsoft.com/" target="_blank" rel="noreferrer">clarity.microsoft.com</a>.</>
                  ) : (
                    "Free heatmaps and visitor recordings. Create a project at clarity.microsoft.com and paste its ID here."
                  )
                ) : (
                  <span className="text-[#b4232a]">The ID is the short code shown by clarity.microsoft.com</span>
                )
              }
            >
              <Input value={f.clarity} disabled={disabled} onChange={(e) => set("clarity", e.target.value)} placeholder="abcdefghij" className="font-mono" />
            </Field>
            <Field
              label="Bing Webmaster verification code"
              hint={
                bingValid ? (
                  "Verifies the site in Bing Webmaster Tools (which also covers DuckDuckGo). Easiest: in Bing Webmaster, choose Import from Google Search Console, or paste the content of its msvalidate.01 tag."
                ) : (
                  <span className="text-[#b4232a]">One long code with no spaces, from Bing Webmaster Tools</span>
                )
              }
            >
              <Input value={f.bing} disabled={disabled} onChange={(e) => set("bing", e.target.value)} placeholder="Paste the msvalidate.01 content" className="font-mono" />
            </Field>
          </div>
        </Panel>

        <IndexNowPanel isOwner={isOwner} />

        {isOwner && <EmailPanel />}

        <Panel title="Business details" description="Used in the header, footer, contact page and Google's business information. Empty fields keep the current details.">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Phone">
              <Input value={f.phone} disabled={disabled} onChange={(e) => set("phone", e.target.value)} placeholder={defaults.phone} />
            </Field>
            <Field label="Email">
              <Input type="email" value={f.email} disabled={disabled} onChange={(e) => set("email", e.target.value)} placeholder={defaults.email} />
            </Field>
            <Field label="Address line 1">
              <Input value={f.addressLine1} disabled={disabled} onChange={(e) => set("addressLine1", e.target.value)} placeholder={defaults.addressLine1} />
            </Field>
            <Field label="Address line 2">
              <Input value={f.addressLine2} disabled={disabled} onChange={(e) => set("addressLine2", e.target.value)} placeholder={defaults.addressLine2} />
            </Field>
            <Field label="Reply time" className="sm:col-span-2" hint="Shown next to the enquiry form.">
              <Input value={f.reply} disabled={disabled} onChange={(e) => set("reply", e.target.value)} placeholder={defaults.reply} />
            </Field>
          </div>
        </Panel>

        {isOwner && (
          <div className="sticky bottom-0 -mx-4 flex items-center justify-end gap-3 border-t border-[#dbe6f1] bg-[#f6f9fc]/95 px-4 py-3 backdrop-blur sm:mx-0 sm:rounded-md sm:border">
            {dirty && <span className="mr-auto text-sm text-[#6A89A7]">Unsaved changes</span>}
            <Button variant="ghost" disabled={!dirty || saving} onClick={() => setF(initial)}>
              Discard
            </Button>
            <Button disabled={!dirty || saving} onClick={() => void save()}>
              {saving ? "Saving…" : "Save settings"}
            </Button>
          </div>
        )}
      </div>
    </>
  );
}
