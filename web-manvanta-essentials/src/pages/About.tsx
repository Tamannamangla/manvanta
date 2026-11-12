import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Headset, Layers, Mail, MapPin, Phone, ShieldCheck, CalendarCheck } from "lucide-react";
import { CONTACT } from "@/data/products";
import { FloatingShapes, Reveal, TiltCard } from "@/components/motion";
import { DownloadCatalog } from "@/components/DownloadCatalog";
import { useSeo } from "@/lib/seo";

const VALUES = [
  { icon: ShieldCheck, title: "Purity", text: "Food-grade ingredients with consistent quality you can trust." },
  { icon: Layers, title: "Transparency", text: "Clear information and honest, straightforward dealings." },
  { icon: CalendarCheck, title: "Reliability", text: "Timely supply and dependable prices, backed by good service." },
];

export default function About() {
  const hero = useRef<HTMLElement>(null);
  useSeo({
    title: "About Manvanta Essentials | Food Ingredients Supplier, Delhi",
    description:
      "Manvanta Essentials is a Delhi-based supplier of food ingredients to businesses across India, built on purity, transparency and reliable supply.",
    path: "/about",
  });
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: hero, offset: ["start start", "end start"] });
  const logoY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 80]);
  const logoRotate = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -6]);

  return (
    <>
      <section ref={hero} className="hero-wash relative overflow-hidden">
        <FloatingShapes />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 lg:grid-cols-[1.25fr_auto_1fr] lg:px-8">
          <motion.div style={{ y: logoY, rotate: logoRotate }} className="mx-auto w-full max-w-[560px]">
            <motion.img
              src="/images/manvanta-logo.png"
              alt="Manvanta Essentials"
              initial={{ opacity: 0, scale: 0.92, rotateY: -18 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="w-full drop-shadow-[0_24px_30px_hsl(210_23%_28%/0.25)]"
            />
          </motion.div>
          <div className="hidden h-40 w-px bg-primary/20 lg:block" aria-hidden />
          <Reveal>
            <h1 className="text-[42px] font-extrabold leading-[1.05] text-primary sm:text-[54px]">
              Trusted ingredients.
              <br />
              Reliable partners.
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 lg:grid-cols-2 lg:px-8">
        <Reveal>
          <h2 className="text-3xl font-extrabold text-primary md:text-4xl">About Manvanta Essentials</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-foreground/85">
            Manvanta Essentials is a B2B food ingredients supplier for businesses across India. We make it easy for
            food brands to get the right ingredients with assured quality, clear and honest dealings, timely supply
            and good service, at reliable prices.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-foreground/85">
            From dairy and plant proteins to cocoa, flavours, gums, starches and sweeteners, we keep your production moving with a single,
            dependable point of contact.
          </p>
          <DownloadCatalog className="mt-6" label="Download our catalogue" />
        </Reveal>
        <Reveal delay={0.1}>
          <img
            src="/images/about_bowls.png"
            alt="Bowls of cocoa powder, starch and protein powder"
            className="w-full rounded-3xl object-cover"
            loading="lazy"
          />
        </Reveal>
      </section>

      <section aria-label="Our values" className="mx-auto max-w-7xl px-5 lg:px-8">
        <ul className="grid gap-6 md:grid-cols-3">
          {VALUES.map((v, i) => (
            <li key={v.title}>
              <Reveal delay={i * 0.08} className="h-full">
                <TiltCard className="rounded-2xl">
                  <div className="card-raised flex h-full items-start gap-5 p-6">
                    <span
                      className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-secondary text-primary"
                      style={{ transform: "translateZ(40px)" }}
                    >
                      <v.icon className="h-8 w-8" strokeWidth={1.7} aria-hidden />
                    </span>
                    <div className="border-l border-border pl-5">
                      <h3 className="text-2xl font-extrabold text-primary">{v.title}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-foreground/80">{v.text}</p>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-10">
          <ul className="grid gap-4 rounded-2xl bg-secondary/70 p-6 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-primary/15">
            <li className="flex items-start gap-3 font-semibold md:px-4">
              <MapPin className="h-6 w-6 shrink-0 text-primary" aria-hidden />
              <a href={CONTACT.mapsHref} target="_blank" rel="noreferrer" className="text-[15px] leading-snug hover:text-primary">
                {CONTACT.addressLines[0]}, {CONTACT.addressLines[1]}
              </a>
            </li>
            <li className="flex items-center gap-3 font-semibold md:px-4">
              <Mail className="h-6 w-6 text-primary" aria-hidden />
              <a href={`mailto:${CONTACT.email}`} className="hover:text-primary">
                {CONTACT.email}
              </a>
            </li>
            <li className="flex items-center gap-3 font-semibold md:px-4">
              <Phone className="h-6 w-6 text-primary" aria-hidden />
              <a href={CONTACT.phoneHref} className="hover:text-primary">
                {CONTACT.phone}
              </a>
            </li>
            <li className="flex items-center gap-3 font-semibold md:px-4">
              <Headset className="h-6 w-6 text-leaf" aria-hidden /> {CONTACT.reply}
            </li>
          </ul>
        </Reveal>
      </section>
    </>
  );
}
