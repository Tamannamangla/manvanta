import { useEffect, useState, type ReactNode } from "react";
import { CheckCircle2, Mail, Send, TriangleAlert } from "lucide-react";

import { Button } from "@/components/ui/button";
import { api, errorText } from "../api";
import { Panel, Pill, fmtDate } from "../ui";

type Test = { at: number; ok: boolean; message: string; by: string };
type Last = { id: number; created_at: number; email_error: string } | null;
type Status = { relay: string; inbox: string; lastTest: Test | null; lastSent: Last; lastFailed: Last; failed30d: number };
type Result = { ok: boolean; message: string; needsActivation: boolean };

/** Enquiry email health and the FormSubmit activation helper (owner only). */
export default function EmailPanel() {
  const [status, setStatus] = useState<Status | null>(null);
  const [loadError, setLoadError] = useState("");
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const load = () =>
    api<Status>("GET", "/admin/email-status")
      .then((s) => {
        setStatus(s);
        setLoadError("");
      })
      .catch((e) => setLoadError(errorText(e)));

  useEffect(() => {
    void load();
  }, []);

  const send = async () => {
    setSending(true);
    try {
      setResult(await api<Result>("POST", "/admin/email-test", {}));
    } catch (e) {
      setResult({ ok: false, message: errorText(e), needsActivation: false });
    } finally {
      setSending(false);
      void load();
    }
  };

  const test = status?.lastTest;
  const resend = status?.relay === "Resend";
  const activated = resend ? !!test?.ok && /resend/i.test(test.message) : !!status?.lastSent || !!test?.ok;
  const waiting = !resend && !activated && !!test && /activat/i.test(test.message);

  return (
    <Panel
      title="Enquiry email"
      description={
        <>
          Every enquiry is saved here first, then emailed to <span className="font-medium text-[#384959]">{status?.inbox ?? "…"}</span>{" "}
          {resend ? "through Resend (FormSubmit is the backup)." : "through FormSubmit, a free email relay."}
        </>
      }
      actions={
        activated ? (
          <Pill tone="ok">Working</Pill>
        ) : waiting ? (
          <Pill tone="warn">Needs activation</Pill>
        ) : resend ? (
          <Pill tone="muted">Press “Send test email”</Pill>
        ) : (
          <Pill tone="muted">Not tested yet</Pill>
        )
      }
    >
      {loadError && <p className="mb-3 text-sm text-[#b4232a]">{loadError}</p>}

      <dl className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
        <Row label="Last test">{test ? `${fmtDate(test.at)} · ${test.ok ? "delivered" : "not delivered"}` : "Never"}</Row>
        <Row label="Last enquiry emailed">{status?.lastSent ? fmtDate(status.lastSent.created_at) : "None yet"}</Row>
        <Row label="Last email failure">{status?.lastFailed ? fmtDate(status.lastFailed.created_at) : "None"}</Row>
        <Row label="Failures in 30 days">{status ? String(status.failed30d) : "—"}</Row>
      </dl>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button size="sm" disabled={sending} onClick={() => void send()}>
          <Send className="h-3.5 w-3.5" /> {sending ? "Sending…" : "Send test email"}
        </Button>
        {result && (
          <span className={`flex items-center gap-1.5 text-sm ${result.ok ? "text-[#1f7a4d]" : "text-[#b4232a]"}`}>
            {result.ok ? <CheckCircle2 className="h-4 w-4" /> : <TriangleAlert className="h-4 w-4" />}
            {result.ok ? `${result.message}. Check your inbox for “Test email from the Manvanta admin”.` : result.needsActivation ? "Activation needed: FormSubmit has emailed you an “Activate Form” link." : result.message}
          </span>
        )}
      </div>

      {!activated && !resend && (
        <div className="mt-4 rounded-md border border-[#dbe6f1] bg-[#f6f9fc] p-4 text-sm text-[#384959]">
          <p className="mb-2 flex items-center gap-2 font-medium">
            <Mail className="h-4 w-4 text-[#6A89A7]" /> Turn on email delivery (one time)
          </p>
          <ol className="list-decimal space-y-1 pl-5 text-[#4d6175]">
            <li>Press “Send test email”.</li>
            <li>In Gmail, open the email from FormSubmit about activating your form. Check Spam and Promotions if it isn't in your inbox.</li>
            <li>Click “Activate Form” in that email.</li>
            <li>Come back and press “Send test email” again. It should say “Delivered”.</li>
          </ol>
          <p className="mt-2 text-xs text-[#7d8fa0]">Enquiries sent before activation are still saved here. FormSubmit also says it delivers them once you activate.</p>
        </div>
      )}
    </Panel>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex justify-between gap-3 border-b border-[#e8eff6] py-1.5">
      <dt className="text-[#7d8fa0]">{label}</dt>
      <dd className="text-right text-[#384959]">{children}</dd>
    </div>
  );
}
