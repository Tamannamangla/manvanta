import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Download, Globe2, Loader2, Mail, MapPin, Phone, RotateCw, UserPlus } from "lucide-react";
import { CONTACT } from "@/data/products";
import { Reveal, TiltCard } from "@/components/motion";
import { useSeo } from "@/lib/seo";
import { buildVCard, cardAddress, downloadCardPdf, downloadVCard, qrDataUrl } from "@/lib/visitingCard";

function CardFront({ qr }: { qr: string | null }) {
  const address = cardAddress();
  return (
    <div className="absolute inset-0 flex overflow-hidden rounded-[3cqw] bg-white [backface-visibility:hidden]">
      <div className="w-[1.8cqw] bg-primary" />
      <div className="w-[0.9cqw] bg-accent" />
      <div className="flex flex-1 flex-col justify-between py-[5cqw] pl-[5.5cqw]">
        <img src="/images/manvanta-logo.png" alt="Manvanta Essentials logo" className="w-[38cqw]" draggable={false} />
        <div className="text-left">
          <p className="font-display text-[5.6cqw] font-extrabold leading-none text-primary">{CONTACT.name}</p>
          <p className="mt-[1.6cqw] text-[2.5cqw] font-bold uppercase tracking-[0.22em] text-[hsl(209_26%_45%)]">
            {CONTACT.brand}
          </p>
          <span className="mt-[1.8cqw] block h-[0.4cqw] w-[25cqw] bg-accent" />
          <p className="mt-[2cqw] flex items-center gap-[1.4cqw] text-[3.1cqw] font-medium text-primary">
            <Mail className="h-[3.2cqw] w-[3.2cqw] text-leaf" aria-hidden /> {CONTACT.email}
          </p>
          <p className="mt-[1cqw] flex items-center gap-[1.4cqw] text-[3.1cqw] font-medium text-primary">
            <Phone className="h-[3.2cqw] w-[3.2cqw] text-leaf" aria-hidden /> {CONTACT.phone}
          </p>
          <p className="mt-[1cqw] flex items-center gap-[1.4cqw] text-[3.1cqw] font-medium text-primary">
            <Globe2 className="h-[3.2cqw] w-[3.2cqw] text-leaf" aria-hidden /> {CONTACT.website}
          </p>
          {address && (
            <p className="mt-[1cqw] flex items-start gap-[1.4cqw] text-[2.5cqw] leading-[1.3] text-primary/90">
              <MapPin className="mt-[0.2cqw] h-[3cqw] w-[3cqw] shrink-0 text-leaf" aria-hidden />
              <span>
                {CONTACT.addressLines[0]}
                <br />
                {CONTACT.addressLines[1]}
              </span>
            </p>
          )}
        </div>
      </div>
      <div className="my-[8.4cqw] mr-[6cqw] flex w-[28cqw] flex-col items-center justify-center gap-[2.4cqw] rounded-[2.8cqw] bg-[#E6F2FE]">
        <div className="rounded-[1.7cqw] bg-white p-[1.4cqw]">
          {qr ? (
            <img src={qr} alt="QR code to save Manthan Mangla's contact" className="h-[22cqw] w-[22cqw]" />
          ) : (
            <div className="h-[22cqw] w-[22cqw] animate-pulse rounded bg-secondary" />
          )}
        </div>
        <p className="text-center text-[2.2cqw] font-bold uppercase leading-tight tracking-wider text-primary">
          Scan to save
          <br />
          contact
        </p>
      </div>
    </div>
  );
}

function CardBack() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-[3cqw] bg-primary [backface-visibility:hidden] [transform:rotateY(180deg)]">
      <div aria-hidden className="absolute -right-[12cqw] -top-[18cqw] h-[50cqw] w-[50cqw] rounded-full bg-leaf/25 blur-2xl" />
      <div aria-hidden className="absolute -bottom-[20cqw] -left-[10cqw] h-[45cqw] w-[45cqw] rounded-full bg-accent/20 blur-2xl" />
      <div className="relative flex h-[28cqw] w-[28cqw] items-center justify-center rounded-full bg-white ring-[1.4cqw] ring-leaf">
        <img src="/images/manvanta-seal.png" alt="Manvanta Essentials seal" className="w-[19cqw]" draggable={false} />
      </div>
      <p className="relative mt-[5cqw] font-display text-[3.6cqw] font-bold text-white">
        Trusted ingredients. Reliable partners.
      </p>
      <p className="relative mt-[1.6cqw] text-[2.2cqw] font-medium uppercase tracking-[0.18em] text-[#BDDDFC]">
        Food ingredients for businesses across India
      </p>
    </div>
  );
}

const VisitingCard = () => {
  const reduce = useReducedMotion();
  const [flipped, setFlipped] = useState(false);
  const [qr, setQr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const siteUrl = useMemo(() => CONTACT.websiteHref, []);

  useSeo({
    title: `${CONTACT.name} | Visiting Card | Manvanta Essentials`,
    description: `Contact ${CONTACT.name}, Manvanta Essentials: phone, email, address and website. Save the contact or download the visiting card.`,
    path: "/visiting-card",
  });

  useEffect(() => {
    qrDataUrl(buildVCard(siteUrl)).then(setQr).catch(() => setQr(null));
  }, [siteUrl]);

  const onDownload = async () => {
    setBusy(true);
    setError(false);
    try {
      await downloadCardPdf(siteUrl);
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="hero-wash relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 pb-20 pt-14 lg:px-8 lg:pt-20">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[hsl(209_26%_45%)]">Visiting card</p>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight text-primary md:text-5xl">
            Let's stay in touch.
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            View {CONTACT.name}'s card, scan the QR code to save the contact to your phone, or download it as a
            print-ready PDF.
          </p>
        </Reveal>

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-[1.35fr_1fr]">
          <Reveal delay={0.1}>
            <TiltCard max={8} className="rounded-[18px]">
              <button
                type="button"
                onClick={() => setFlipped((f) => !f)}
                aria-label={flipped ? "Show front of card" : "Show back of card"}
                className="block w-full rounded-[18px] [container-type:inline-size] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4"
                style={{ perspective: 1600 }}
              >
                <motion.div
                  className="relative aspect-[88.9/50.8] w-full rounded-[3cqw] shadow-[0_40px_70px_-30px_hsl(210_23%_28%/0.55),0_2px_6px_hsl(210_23%_28%/0.08)]"
                  style={{ transformStyle: "preserve-3d" }}
                  animate={{ rotateY: flipped ? 180 : 0 }}
                  transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 70, damping: 14 }}
                >
                  <CardFront qr={qr} />
                  <CardBack />
                </motion.div>
              </button>
            </TiltCard>
            <p className="mt-5 flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <RotateCw className="h-4 w-4 text-leaf" aria-hidden /> Tap the card to flip it
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="card-raised p-7 md:p-8">
              <div className="flex items-center gap-5">
                <div className="shrink-0 rounded-2xl border border-border bg-white p-3">
                  {qr ? (
                    <img src={qr} alt="QR code to save Manthan Mangla's contact" className="h-32 w-32" />
                  ) : (
                    <div className="h-32 w-32 animate-pulse rounded-lg bg-secondary" />
                  )}
                </div>
                <div>
                  <h2 className="text-xl font-extrabold text-primary">Scan to save</h2>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    Point your phone camera at the code to add {CONTACT.name} to your contacts.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onDownload}
                disabled={busy}
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-2xl bg-accent px-6 py-4 text-lg font-bold text-accent-foreground shadow-[0_14px_30px_-14px_hsl(210_80%_55%/0.6)] transition hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-70"
              >
                {busy ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : <Download className="h-5 w-5" aria-hidden />}
                {busy ? "Preparing PDF..." : "Download PDF"}
              </button>
              <button
                type="button"
                onClick={() => downloadVCard(siteUrl)}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl border border-border bg-white px-6 py-3.5 font-semibold text-primary transition hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <UserPlus className="h-5 w-5 text-leaf" aria-hidden /> Save to contacts
              </button>
              {error && (
                <p role="alert" className="mt-3 text-sm font-medium text-destructive">
                  The PDF could not be created. Please try again.
                </p>
              )}
              <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
                Standard business card size (88.9 × 50.8 mm), front and back, ready to print.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default VisitingCard;
