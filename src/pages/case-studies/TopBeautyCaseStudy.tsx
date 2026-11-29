import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { NextProject } from "@/components/case-study/NextProject";
import { ExternalLink, ArrowUpRight, ShieldCheck, Languages, Sparkles } from "lucide-react";
import type { Work } from "@/types/work";

interface TopBeautyCaseStudyProps {
  work: Work;
  nextWork: Work;
}

const IMG = (name: string) => `/projects/top-beauty/${name}`;

const AR_FONT = { fontFamily: "Cairo, system-ui, sans-serif" } as const;

/* ------------------------------------------------------------------ */
/* Small presentational helpers                                        */
/* ------------------------------------------------------------------ */

function SectionLabel({ index, children }: { index: string; children: string }) {
  return (
    <p className="flex items-center gap-3 text-[10px] font-mono uppercase tracking-[0.35em] text-plum-soft/70 mb-6">
      <span className="text-gold/80">{index}</span>
      <span className="h-px w-8 bg-plum-soft/30" />
      {children}
    </p>
  );
}

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 0.15, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Case study                                                          */
/* ------------------------------------------------------------------ */

export function TopBeautyCaseStudy({ work, nextWork }: TopBeautyCaseStudyProps) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [locale, setLocale] = useState<"ar" | "en">("ar");
  const [showLivePill, setShowLivePill] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowLivePill(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const tracks = [
    {
      id: "makeup",
      n: "01",
      title: { ar: "المكياج", en: "Makeup" },
      en: "From skin fundamentals to bridal and cinematic artistry — build a signature look with accredited, hands-on practice.",
      ar: "برنامج احتراف المكياج السينمائي والعرائسي المعتمد — تأسيس البشرة، دمج الألوان، وإطلالات المناسبات.",
      image: IMG("track-makeup.webp"),
      price: "2,499 SAR",
    },
    {
      id: "hair",
      n: "02",
      title: { ar: "تصفيف الشعر الاحترافي", en: "Professional Hair Styling" },
      en: "Volume, Hollywood waves, braids and bridal work — with four international stylists attached to the track.",
      ar: "تسريحات الفوليوم، تموجات هوليوود، الضفائر وتسريحات العرائس — بأيدي أربعة مدربين دوليين.",
      image: IMG("track-hair.webp"),
      price: "1,999 SAR",
    },
    {
      id: "skincare",
      n: "03",
      title: { ar: "العناية بالبشرة والتجميل غير الجراحي", en: "Skincare & Non-Surgical Aesthetics" },
      en: "Skin physiology plus derma pen, deep RF, hydrafacial and therapeutic cupid massage protocols.",
      ar: "فسيولوجيا البشرة وتقنيات الديرما بن، الديب RF، الهايدرافيشال ومساج الكوبيدو العلاجي.",
      image: IMG("track-skincare.webp"),
      price: "2,499 SAR",
    },
    {
      id: "spa",
      n: "04",
      title: { ar: "السبا والباديكير والمانيكير", en: "Spa, Pedicure & Manicure" },
      en: "Full hand and foot care with relaxation protocols measured against professional hygiene standards.",
      ar: "العناية المتكاملة باليدين والقدمين وبروتوكولات الاسترخاء وفق معايير الجودة والنظافة المهنية.",
      image: IMG("track-spa.webp"),
      price: "Schedule soon",
    },
  ];

  const trainers = [
    {
      name: "Mansoura Ben Soltana",
      nameAr: "أ. منصورة بن سلطانة",
      image: IMG("trainer-mansoura.webp"),
      line: "25+ years · Leeds-certified · international jury president",
      track: "Skincare & non-surgical aesthetics",
    },
    {
      name: "Toxir Hatamov",
      nameAr: "توكسير حاتموف",
      image: IMG("trainer-hatamov.webp"),
      line: "International hair stylist & educator",
      track: "Hair",
    },
    {
      name: "Amani Khaled",
      nameAr: "أماني خالد",
      image: IMG("trainer-amani.webp"),
      line: "15+ years · bridal & occasion styling",
      track: "Hair",
    },
    {
      name: "Georgiy Kot",
      nameAr: "جورجي كوت",
      image: IMG("trainer-georgiy.webp"),
      line: "International Russian hair artist",
      track: "Hair",
    },
    {
      name: "Farrukh Shamuratov",
      nameAr: "فاروق شاموراتوف",
      image: IMG("trainer-farrukh.webp"),
      line: "President, Uzbekistan Barbers Association",
      track: "Hair",
    },
    {
      name: "Rira",
      nameAr: "ريرا",
      image: IMG("trainer-rira.webp"),
      line: "Master makeup artist & educator",
      track: "Makeup",
    },
  ];

  const pages = [
    "Home",
    "About",
    "Courses",
    "Accreditations",
    "Trainers",
    "Portfolio",
    "Partners",
    "Blog",
    "Affiliate",
    "Contact",
  ];

  const buildLog = [
    { date: "Nov 19", text: "Static build, then the Vite + React source moved in behind it" },
    { date: "Nov 20", text: "Full multi-page rebuild with real academy content and the new logo" },
    { date: "Nov 20", text: "SPA scroll bug, mobile input zoom, trainer certificate modal, route code-splitting" },
    { date: "Nov 20", text: "Redesign to a pearl-ivory editorial theme, bilingual copywriting, 2026 championship" },
    { date: "Nov 21", text: "Vercel Web Analytics wired to the production domain" },
    { date: "Nov 22", text: "HTTP security headers + proprietary README before handover" },
    { date: "Nov 24", text: "Real Instagram/TikTok marks, nav overflow fix, Riyadh-only cohort alignment" },
    { date: "Nov 25", text: "Lead-sheet logging, dated December program, trainer picker on course cards" },
    { date: "Nov 26", text: "Trainer portraits via WhatsApp upload, count-up stats, reveals, page transitions" },
    { date: "Nov 26", text: ".htaccess SPA rewrites so the same build also runs on cPanel hosting" },
  ];

  const swatches = [
    { name: "Plum", hex: "#7B1E7A", role: "Primary brand" },
    { name: "Deep ink", hex: "#221229", role: "Text / dark surfaces" },
    { name: "Pearl", hex: "#FCF9FD", role: "Page ground" },
    { name: "Lilac", hex: "#EAE0EF", role: "Borders / dividers" },
    { name: "Gold", hex: "#9A784C", role: "Accent / awards" },
  ];

  const typeScale = [
    { sample: "أتقني فن الجمال", font: "Amiri", use: "Arabic display", style: { fontFamily: "Amiri, serif" } },
    { sample: "تدرّب مع محترفات", font: "Cairo", use: "Arabic body", style: AR_FONT },
    { sample: "Master the craft", font: "Playfair Display", use: "English display", style: { fontFamily: "'Playfair Display', Georgia, serif" } },
    { sample: "Accredited training", font: "Plus Jakarta Sans", use: "English body", style: { fontFamily: "'Plus Jakarta Sans', sans-serif" } },
  ];

  const specimen = {
    title: { ar: "دورة تصفيف الشعر الاحترافي", en: "Professional Hair Styling Course" },
    meta: {
      ar: "٣ أيام تدريبية · الرياض · ٩:٠٠ ص – ٣:٠٠ م",
      en: "3 training days · Riyadh · 9:00 AM – 3:00 PM",
    },
    body: {
      ar: "تدريب عملي لمدة ثلاثة أيام على تسريحات الفوليوم والتموجات الرومانسية والكلاسيكية والضفائر وتسريحات العرائس.",
      en: "Three days of hands-on practice across volume work, romantic and classic waves, braids and bridal styling.",
    },
    trainer: { ar: "أماني خالد · +١٥ عاماً من الخبرة", en: "Amani Khaled · 15+ years of experience" },
    price: { ar: "السعر عند الاستفسار", en: "Price on inquiry" },
    cta: { ar: "استفسري عن التسجيل", en: "Inquire about enrolment" },
    label: { ar: "تصفيف الشعر الاحترافي", en: "HAIR TRACK" },
    badge: { ar: "معتمدة من TVTC", en: "TVTC accredited" },
  };

  return (
    <div className="w-full bg-background">

      {/* ============================================================ */}
      {/* HERO                                                          */}
      {/* ============================================================ */}
      <section className="relative min-h-[92vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={IMG("hero-stage.webp")}
            alt="Top Beauty Academy conference stage in Riyadh"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/85 to-background/30" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(123,30,122,0.45),transparent_55%)]" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 pb-16 md:pb-24 pt-32">
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 0.15, 0.25, 1] }}
          >
            <div className="flex flex-wrap items-center gap-3 mb-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-black/30 px-3 py-1 text-[10px] font-mono uppercase tracking-[0.25em] text-gold">
                <ShieldCheck className="h-3.5 w-3.5" /> TVTC accredited
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-plum-soft/30 bg-black/30 px-3 py-1 text-[10px] font-mono uppercase tracking-[0.25em] text-plum-soft">
                <Languages className="h-3.5 w-3.5" /> Arabic-first · English parallel
              </span>
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground">
                2026 · Riyadh, KSA
              </span>
            </div>

            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-extrabold leading-[0.95] tracking-tight text-balance">
              Top Beauty
              <span className="block text-plum-soft">Academy</span>
            </h1>

            <p
              className="mt-5 text-3xl md:text-5xl text-foreground/80"
              style={{ fontFamily: "Amiri, serif", lineHeight: 1.5 }}
            >
              توب بيوتي
            </p>

            <p className="mt-8 max-w-2xl text-lg md:text-xl text-muted-foreground leading-relaxed">
              An accredited beauty academy in central Riyadh, rebuilt as a bilingual platform that has to earn
              trust before it sells anything. Designed, written, engineered and shipped in eight days.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              {work.liveUrl && (
                <a
                  href={work.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-plum px-6 py-3 text-sm font-semibold text-plum-foreground transition-transform hover:scale-[1.03]"
                >
                  <ExternalLink className="h-4 w-4" /> View live platform
                </a>
              )}
              <a
                href="#build-log"
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-plum-soft hover:text-plum-soft"
              >
                Read the build log <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-border/60 pt-8 max-w-3xl">
              {[
                { value: "792", label: "Certified graduates" },
                { value: "4", label: "Career tracks" },
                { value: "10", label: "Pages shipped" },
                { value: "38", label: "Commits in 8 days" },
              ].map((s) => (
                <div key={s.label}>
                  <span className="block font-display text-3xl md:text-4xl font-bold text-gold">{s.value}</span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{s.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SNAPSHOT                                                      */}
      {/* ============================================================ */}
      <div className="container mx-auto px-4 md:px-8 max-w-6xl py-20">
        <Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Role", value: "Design + Frontend" },
              { label: "Timeline", value: "Nov 2026 · 8 days" },
              { label: "Stack", value: "React 19 · TS · Vite" },
              { label: "Runtime", value: "Vercel + cPanel" },
            ].map((item) => (
              <div key={item.label} className="rounded-xl border border-border/60 bg-card/50 p-5">
                <span className="block text-[10px] font-mono uppercase tracking-[0.25em] text-plum-soft/70 mb-2">
                  {item.label}
                </span>
                <span className="font-display text-sm md:text-base font-semibold">{item.value}</span>
              </div>
            ))}
          </div>
        </Reveal>

        {/* ---------------- 01 Overview ---------------- */}
        <Reveal className="mt-24">
          <SectionLabel index="01">Overview</SectionLabel>
          <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight max-w-3xl text-balance">
            A luxury brand that has to prove itself before it can sell
          </h2>
          <div className="mt-8 grid md:grid-cols-12 gap-8">
            <p className="md:col-span-7 text-lg md:text-xl text-muted-foreground leading-relaxed">
              Top Beauty Academy trains women in Riyadh for professional beauty careers across makeup, hairstyling,
              skincare and non-surgical aesthetics, spa and nail care. It holds TVTC accreditation, awards four
              international certificates alongside it, and brings trainers in from East Asia and Europe.
            </p>
            <p className="md:col-span-5 text-base text-muted-foreground/90 leading-relaxed">
              None of that credibility transfers automatically to a website. The platform had to make an unfamiliar
              academy feel established within seconds — in Arabic first — while pricing stays a conversation rather
              than a checkout.
            </p>
          </div>
        </Reveal>

        {/* ---------------- 02 Brief ---------------- */}
        <Reveal className="mt-24">
          <SectionLabel index="02">The brief</SectionLabel>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                title: "Credibility as an interface",
                body: "Accreditation, four international certificates, trainer dossiers and 792 certified graduates are the product. They sit near the top of the page as evidence, not as a badge strip.",
              },
              {
                title: "Arabic-first, not translated",
                body: "The Arabic layout is the source of truth: RTL rhythm, Amiri display headings, Cairo body copy, and copy written for an Arabic-speaking audience rather than mirrored from English.",
              },
              {
                title: "Inquiry, not checkout",
                body: "Dated offerings carry no published price. Every CTA routes into a consultation flow that classifies intent, logs it, and hands the visitor a prefilled WhatsApp message.",
              },
            ].map((card, i) => (
              <Reveal key={card.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-border/60 bg-gradient-to-b from-card to-background p-6">
                  <span className="font-mono text-[10px] tracking-[0.3em] text-gold/80">
                    0{i + 1}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold leading-snug">{card.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{card.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        {/* ---------------- 03 Architecture ---------------- */}
        <Reveal className="mt-24">
          <SectionLabel index="03">Architecture</SectionLabel>
          <div className="grid md:grid-cols-12 gap-10 items-start">
            <div className="md:col-span-7">
              <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight">
                Ten pages, one content model
              </h2>
              <p className="mt-5 text-muted-foreground leading-relaxed">
                Every page renders from a single typed data module — courses, trainers, dated offerings, packages,
                partners, accreditations, blog posts and portfolio projects. Arabic and English live side by side in
                the same record, so a copy edit can never desynchronise the two languages.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {pages.map((p) => (
                  <span
                    key={p}
                    className="rounded-full border border-border/70 bg-card/60 px-3 py-1.5 text-xs text-muted-foreground"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
            <div className="md:col-span-5 rounded-2xl border border-border/60 bg-card/40 p-6">
              <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-plum-soft/70 mb-4">Content layer</p>
              <dl className="space-y-3 text-sm">
                {[
                  ["Content module", "1,773 lines"],
                  ["Structured entries", "54 records"],
                  ["Navigation targets", "9 primary + 1"],
                  ["Trainer dossiers", "6 active + 3 guest"],
                  ["Dated offerings", "9 (December)"],
                  ["Blog posts", "5 long-form"],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-baseline justify-between gap-4 border-b border-border/40 pb-2 last:border-0">
                    <dt className="text-muted-foreground">{k}</dt>
                    <dd className="font-mono text-xs text-foreground/90">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Reveal>
      </div>

      {/* ============================================================ */}
      {/* 04 BILINGUAL SPECIMEN (interactive)                           */}
      {/* ============================================================ */}
      <section className="w-full border-y border-border/60 bg-gradient-to-b from-[#1a0f22] via-background to-background py-24">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <Reveal>
            <SectionLabel index="04">The bilingual system</SectionLabel>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight max-w-xl text-balance">
                One component, two directions
              </h2>
              <div className="inline-flex rounded-full border border-border p-1 self-start">
                {(["ar", "en"] as const).map((l) => (
                  <button
                    key={l}
                    onClick={() => setLocale(l)}
                    className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] transition-colors ${
                      locale === l ? "bg-plum text-plum-foreground" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {l === "ar" ? "العربية" : "English"}
                  </button>
                ))}
              </div>
            </div>
            <p className="mt-5 max-w-2xl text-muted-foreground leading-relaxed">
              Switching a locale flips the document direction, swaps the type stack, and re-reads the same record.
              The specimen below is rendered live from the same content shape the production site uses.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-10">
            <div
              dir={locale === "ar" ? "rtl" : "ltr"}
              lang={locale}
              className="overflow-hidden rounded-3xl border border-border/70 bg-card shadow-2xl"
            >
              <div className="grid md:grid-cols-2">
                <div className="relative min-h-[240px] md:min-h-[380px]">
                  <img
                    src={IMG("track-hair.webp")}
                    alt={specimen.title[locale]}
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="lazy"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-black/60 px-3 py-1 text-[10px] font-mono uppercase tracking-[0.2em] text-gold backdrop-blur">
                    {specimen.label[locale]}
                  </span>
                </div>

                <div className="p-6 md:p-10 flex flex-col gap-4">
                  <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-plum-soft">
                    <Sparkles className="h-3.5 w-3.5" />
                    {specimen.badge[locale]}
                  </div>
                  <h3
                    className="text-2xl md:text-3xl font-bold leading-snug"
                    style={
                      locale === "ar"
                        ? { fontFamily: "Amiri, serif", lineHeight: 1.5 }
                        : { fontFamily: "'Playfair Display', Georgia, serif" }
                    }
                  >
                    {specimen.title[locale]}
                  </h3>
                  <p className="text-sm text-muted-foreground" style={locale === "ar" ? AR_FONT : undefined}>
                    {specimen.meta[locale]}
                  </p>
                  <p
                    className="text-base text-muted-foreground leading-relaxed"
                    style={locale === "ar" ? { ...AR_FONT, lineHeight: 1.95 } : undefined}
                  >
                    {specimen.body[locale]}
                  </p>
                  <p className="text-sm text-foreground/80" style={locale === "ar" ? AR_FONT : undefined}>
                    {specimen.trainer[locale]}
                  </p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-border/60 pt-5">
                    <span className="text-sm font-semibold text-gold" style={locale === "ar" ? AR_FONT : undefined}>
                      {specimen.price[locale]}
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full bg-plum px-5 py-2.5 text-sm font-semibold text-plum-foreground">
                      {specimen.cta[locale]}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="mt-8 grid md:grid-cols-3 gap-4">
            {[
              ["Direction", "<html dir> + lang are driven by the locale state, not by a CSS mirror."],
              ["Type", "Amiri and Cairo for Arabic, Playfair and Plus Jakarta for English — two rhythms, one baseline."],
              ["Numbers", "Arabic-Indic numerals in copy, Latin numerals in prices and phone numbers."],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.06}>
                <div className="rounded-xl border border-border/50 bg-card/40 p-5">
                  <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-plum-soft/70 mb-2">{t}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 05 TRACKS                                                     */}
      {/* ============================================================ */}
      <div className="container mx-auto px-4 md:px-8 max-w-6xl py-24">
        <Reveal>
          <SectionLabel index="05">Four tracks</SectionLabel>
          <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight max-w-2xl text-balance">
            Each track sells a career, not a lesson
          </h2>
          <p className="mt-5 max-w-2xl text-muted-foreground leading-relaxed">
            Track cards carry the outcome, the trainer roster and the price band. The hair track alone links four
            international stylists, so the visitor can pick a trainer before she picks a date.
          </p>
        </Reveal>

        <div className="mt-10 grid md:grid-cols-2 gap-5">
          {tracks.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.07}>
              <div className="group h-full overflow-hidden rounded-3xl border border-border/60 bg-card">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={t.image}
                    alt={t.title.en}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                    <h3 className="font-display text-lg md:text-xl font-bold text-white leading-tight">
                      {t.title.en}
                    </h3>
                    <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                      {t.n}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-sm text-muted-foreground leading-relaxed">{t.en}</p>
                  <p dir="rtl" className="mt-3 text-sm text-muted-foreground/80 leading-loose" style={AR_FONT}>
                    {t.ar}
                  </p>
                  <span className="mt-4 inline-block rounded-full border border-border/60 px-3 py-1 text-[11px] text-foreground/70">
                    {t.price}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* ---------------- 06 Program + championship ---------------- */}
        <Reveal className="mt-24">
          <SectionLabel index="06">Program & championship</SectionLabel>
          <div className="grid md:grid-cols-12 gap-8">
            <div className="md:col-span-7">
              <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight">
                A dated December program with rest days baked in
              </h2>
              <p className="mt-5 text-muted-foreground leading-relaxed">
                Nine offerings across three tracks run as courses, then masterclasses judged against the same
                criteria as the championship — so competitors rehearse the rubric before they compete.
              </p>
              <ol className="mt-7 space-y-3">
                {[
                  ["15–17 Dec", "Courses", "Hair, skincare & makeup, 3 days each"],
                  ["18 Dec", "Rest day", "Deliberate gap between blocks"],
                  ["19–21 Dec", "Masterclasses", "One-day intensives + international festival"],
                  ["22 Dec", "Rest day", "Buffer before competition"],
                  ["23 Dec", "Championship", "Top Beauty Championship 2026"],
                ].map(([date, title, note]) => (
                  <li key={date} className="flex gap-4 rounded-xl border border-border/50 bg-card/40 p-4">
                    <span className="w-24 shrink-0 font-mono text-[11px] uppercase tracking-[0.15em] text-gold">
                      {date}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{title}</p>
                      <p className="text-xs text-muted-foreground">{note}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="md:col-span-5 space-y-4">
              <div className="rounded-2xl border border-gold/30 bg-gradient-to-b from-[#241028] to-card p-6">
                <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-gold mb-3">
                  Championship 2026
                </p>
                <h3 className="font-display text-xl font-bold leading-snug">
                  First prize: the trophy and a car
                </h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  Every winner also receives a fully funded trip to represent the academy through one of its partner
                  programs in Europe or Asia. Qualified trainees get 35% off the entry fee.
                </p>
              </div>
              <div className="rounded-2xl border border-border/60 bg-card/50 p-6">
                <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-plum-soft/70 mb-3">Packages</p>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-baseline justify-between gap-3 border-b border-border/40 pb-3">
                    <span className="text-foreground">Tamayuz · premium</span>
                    <span className="font-mono text-xs text-muted-foreground">
                      <s className="opacity-50">3,500</s> → <span className="text-gold">2,499</span> SAR
                    </span>
                  </li>
                  <li className="flex items-baseline justify-between gap-3">
                    <span className="text-foreground">Economy · entry</span>
                    <span className="font-mono text-xs text-muted-foreground">
                      <s className="opacity-50">3,000</s> → <span className="text-gold">1,999</span> SAR
                    </span>
                  </li>
                </ul>
                <p className="mt-4 text-xs text-muted-foreground/80 leading-relaxed">
                  Both include the four international certificates, the TVTC certificate, and five welcome points in
                  the loyalty program. Dated December offerings themselves are priced on inquiry only.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* ---------------- 07 Trainers ---------------- */}
        <Reveal className="mt-24">
          <SectionLabel index="07">Trainer dossiers</SectionLabel>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight max-w-xl text-balance">
              Credentials were the hardest content problem
            </h2>
            <p className="max-w-sm text-sm text-muted-foreground leading-relaxed">
              Twenty-six certificate scans, ministry attestations and jury appointments had to become browsable
              rather than a wall of images.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {trainers.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.05}>
                <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/60 bg-card">
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <img
                      src={t.image}
                      alt={t.name}
                      className="h-full w-full object-cover grayscale-[30%] transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3">
                      <p className="text-xs font-semibold text-white leading-tight">{t.name}</p>
                      <p dir="rtl" className="text-[11px] text-white/70" style={AR_FONT}>
                        {t.nameAr}
                      </p>
                    </div>
                  </div>
                  <div className="p-3 flex-1">
                    <p className="text-[10px] font-mono uppercase tracking-[0.15em] text-plum-soft/70">
                      {t.track}
                    </p>
                    <p className="mt-1 text-[11px] text-muted-foreground leading-snug">{t.line}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} className="mt-6">
            <div className="rounded-2xl border border-border/60 bg-card/40 p-6 md:p-8">
              <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-gold mb-3">Dossier example</p>
              <h3 className="font-display text-xl font-bold">Mansoura Ben Soltana</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed max-w-3xl">
                25+ years across Tunisia, Paris, London, Japan and the Middle East. Internationally certified by the
                University of Leeds, the American University for Professional Studies and the Egyptian syndicate for
                beauty and health services — and president of international judging panels. Her record is presented
                as an archive the visitor can open, certificate by certificate.
              </p>
            </div>
          </Reveal>
        </Reveal>

        {/* ---------------- 08 Lead pipeline ---------------- */}
        <Reveal className="mt-24">
          <SectionLabel index="08">The lead pipeline</SectionLabel>
          <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight max-w-2xl text-balance">
            No prices on the page — so the page has to capture intent instead
          </h2>
          <div className="mt-9 grid md:grid-cols-4 gap-4">
            {[
              ["01", "Intent", "Course, package, championship or consultation — every entry point prefills what it already knows."],
              ["02", "Classify", "One modal shell asks for the inquiry type and the exact offering, trainer or track."],
              ["03", "Log", "The submission is written to a Google Sheet webhook, so the team keeps a lead record."],
              ["04", "Hand off", "The visitor leaves with a prefilled WhatsApp message — same details, zero retyping."],
            ].map(([n, title, body], i) => (
              <Reveal key={n} delay={i * 0.07}>
                <div className="relative h-full rounded-2xl border border-border/60 bg-card/50 p-5">
                  <span className="font-mono text-[10px] tracking-[0.3em] text-gold/80">{n}</span>
                  <h3 className="mt-2 font-display text-base font-bold">{title}</h3>
                  <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{body}</p>
                  {i < 3 && (
                    <span className="absolute -right-2 top-1/2 hidden h-px w-4 bg-border md:block" aria-hidden />
                  )}
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted-foreground leading-relaxed max-w-3xl">
            The interface is deliberately honest about it: dated offerings are labelled “price on inquiry”, and the
            program intro states plainly that the address and year are being confirmed. No invented scarcity, no
            fabricated pricing.
          </p>
        </Reveal>

        {/* ---------------- 09 Design system ---------------- */}
        <Reveal className="mt-24">
          <SectionLabel index="09">Design system</SectionLabel>
          <div className="grid md:grid-cols-12 gap-8">
            <div className="md:col-span-5">
              <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight">
                Plum, pearl and gold
              </h2>
              <p className="mt-5 text-muted-foreground leading-relaxed">
                The palette keeps the brand's purple as a structural colour rather than a highlight: pearl grounds
                the page, plum carries emphasis, gold is reserved for accreditation and awards.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                {swatches.map((s) => (
                  <div key={s.name} className="w-[112px]">
                    <div
                      className="h-16 w-full rounded-lg border border-border/60"
                      style={{ backgroundColor: s.hex }}
                    />
                    <p className="mt-2 text-[11px] font-semibold text-foreground">{s.name}</p>
                    <p className="font-mono text-[10px] text-muted-foreground">{s.hex}</p>
                    <p className="text-[10px] text-muted-foreground/70">{s.role}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-7 space-y-4">
              <div className="rounded-2xl border border-border/60 bg-card/40 p-6">
                <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-plum-soft/70 mb-4">
                  Type stack
                </p>
                <div className="space-y-4">
                  {typeScale.map((t) => (
                    <div key={t.font} className="flex items-baseline justify-between gap-4 border-b border-border/40 pb-3 last:border-0 last:pb-0">
                      <span className="text-xl md:text-2xl text-foreground" style={t.style}>
                        {t.sample}
                      </span>
                      <span className="shrink-0 text-right">
                        <span className="block font-mono text-[10px] uppercase tracking-[0.15em] text-foreground/70">
                          {t.font}
                        </span>
                        <span className="text-[10px] text-muted-foreground">{t.use}</span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-border/60 bg-card/40 p-6">
                <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-plum-soft/70 mb-3">
                  Component library
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Consultation modal shell",
                    "Trainer certificate viewer",
                    "Accordion FAQ",
                    "Track tabs",
                    "Tooltip",
                    "Toast",
                    "Carousel",
                    "Count-up stats",
                    "Scroll reveals",
                    "Page transitions",
                    "Preview ribbon",
                    "Company profile PDF",
                  ].map((c) => (
                    <span
                      key={c}
                      className="rounded-full border border-border/70 bg-background/60 px-3 py-1.5 text-[11px] text-muted-foreground"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* ============================================================ */}
      {/* 10 BUILD LOG                                                  */}
      {/* ============================================================ */}
      <section id="build-log" className="w-full border-y border-border/60 bg-card/20 py-24">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <Reveal>
            <SectionLabel index="10">Build log</SectionLabel>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight max-w-xl text-balance">
                Eight days, 38 commits, four merged pull requests
              </h2>
              <p className="max-w-sm text-sm text-muted-foreground leading-relaxed">
                The work was iterative and client-led: a first build, a full redesign after review, then repeated
                passes over content, credentials and the inquiry flow.
              </p>
            </div>

            <div className="mt-9 grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                ["38", "Commits"],
                ["4", "Merged PRs"],
                ["34", "Source files"],
                ["8.8k", "Lines of TS + CSS"],
              ].map(([v, l]) => (
                <div key={l} className="rounded-xl border border-border/60 bg-card/50 p-5">
                  <span className="block font-display text-2xl md:text-3xl font-bold text-plum-soft">{v}</span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{l}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="mt-10">
            <ol className="relative border-l border-border/60 pl-6 md:pl-8 space-y-5">
              {buildLog.map((entry, i) => (
                <li key={i} className="relative">
                  <span className="absolute -left-[31px] md:-left-[39px] top-1.5 h-2.5 w-2.5 rounded-full bg-plum ring-4 ring-background" />
                  <div className="flex flex-col md:flex-row md:items-baseline gap-1 md:gap-5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold/90 md:w-16 shrink-0">
                      {entry.date}
                    </span>
                    <span className="text-sm text-muted-foreground leading-relaxed">{entry.text}</span>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>

          {/* ---------------- 11 Engineering ---------------- */}
          <Reveal className="mt-20">
            <SectionLabel index="11">Engineering notes</SectionLabel>
            <div className="grid md:grid-cols-2 gap-5">
              {[
                [
                  "Route-level code splitting",
                  "Every page beyond home is lazy-loaded behind Suspense, with a branded fallback so navigation never flashes blank.",
                ],
                [
                  "One shell, ten routes",
                  "A small custom router drives nav state, scroll restoration and page titles from the same path model the content layer uses.",
                ],
                [
                  "Deploy-anywhere build",
                  "Vercel handles SPA rewrites and security headers; a matching .htaccess makes the same bundle work on the academy's cPanel hosting.",
                ],
                [
                  "Assets that stay honest",
                  "Self-hosted fonts through Fontsource, partner logos supplied in light and dark variants, and a handover README marked proprietary.",
                ],
              ].map(([title, body], i) => (
                <Reveal key={title} delay={i * 0.06}>
                  <div className="rounded-2xl border border-border/60 bg-card/40 p-6">
                    <h3 className="font-display text-base font-bold">{title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>

          {/* ---------------- 12 Reflection ---------------- */}
          <Reveal className="mt-20">
            <SectionLabel index="12">Reflection</SectionLabel>
            <div className="grid md:grid-cols-12 gap-8">
              <h2 className="md:col-span-5 font-display text-3xl md:text-4xl font-bold leading-tight">
                What this project changed in how I work
              </h2>
              <div className="md:col-span-7 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Building Arabic-first changes the order of the work. Direction, line height, numeral style and
                  type pairing are decided before a layout exists — retrofitting them later is what makes bilingual
                  sites feel translated.
                </p>
                <p>
                  The certificates were the real design problem. A trainer's authority is not a portrait; it is a
                  stack of documents, and the interface had to make that stack readable without turning into a
                  gallery of scans.
                </p>
                <p>
                  And with no published prices, every pixel above the fold has to carry a different job: persuade,
                  then route. The inquiry pipeline is the product's conversion surface, not an afterthought form.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal className="mt-16">
            <div className="flex flex-wrap items-center gap-4">
              {work.liveUrl && (
                <a
                  href={work.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-plum px-6 py-3 text-sm font-semibold text-plum-foreground transition-transform hover:scale-[1.03]"
                >
                  <ExternalLink className="h-4 w-4" /> Open the live platform
                </a>
              )}
              <span className="text-xs text-muted-foreground">
                Production domain: topevents-sa.com · Deployment: top-beauty-academy.vercel.app
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Sticky live-site shortcut so the destination is always one tap away */}
      {work.liveUrl && (
        <motion.a
          href={work.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open the live Top Beauty Academy platform"
          initial={false}
          animate={{
            opacity: showLivePill ? 1 : 0,
            y: showLivePill ? 0 : 16,
            pointerEvents: showLivePill ? "auto" : "none",
          }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed bottom-5 right-4 md:bottom-8 md:right-8 z-40 inline-flex items-center gap-2 rounded-full border border-plum-soft/40 bg-plum/95 px-5 py-3 text-sm font-semibold text-plum-foreground shadow-xl shadow-black/40 backdrop-blur transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <ExternalLink className="h-4 w-4" />
          <span className="hidden sm:inline">Live site</span>
          <span className="sm:hidden">Live</span>
        </motion.a>
      )}

      <NextProject slug={nextWork.slug} title={nextWork.title} image={nextWork.image} />
    </div>
  );
}
