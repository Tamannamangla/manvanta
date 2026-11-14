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

type Form = { ga4: string; phone: string; email: string; addressLine1: string; addressLine2: string; reply: string };

const fromSettings = (s: SiteSettings): Form => ({
  ga4: s.ga4 ?? "",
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
  const defaults = { phone: CONTACT.phone, email: CONTACT.email, addressLine1: CONTACT.addressLines[0], addressLine2: CONTACT.addressLines[1], reply: CONTACT.reply };

  const save = async () => {
    if (!!f.addressLine1.trim() !== !!f.addressLine2.trim()) return toast.error("Fill in both address lines, or leave both empty.");
    if (!gaValid) return toast.error("The Measurement ID looks like G-XXXXXXXXXX.");
    setSaving(true);
    try {
      const t = (v: string) => v.trim();
      await api("PUT", "/admin/settings", {
        ga4: t(f.ga4).toUpperCase(),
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
