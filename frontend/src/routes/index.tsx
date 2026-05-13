import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { HeroDashboard } from "@/components/HeroDashboard";
import { LogoMarquee } from "@/components/LogoMarquee";
import { ServiceGrid } from "@/components/ServiceGrid";
import { PayPerAppointment } from "@/components/PayPerAppointment";
import { SocialProof } from "@/components/SocialProof";
import { TeamSection } from "@/components/TeamSection";
import { CareerPreview } from "@/components/CareerPreview";
import { HomeFAQ } from "@/components/HomeFAQ";
import { FinalCta } from "@/components/FinalCta";
import heroVideo from "@/assets/video/hero-marketing.mp4";
import { useLang } from "@/i18n/LangContext";
import { TRANSLATIONS } from "@/i18n/translations";

export const Route = createFileRoute("/")({
  head: () => {
    // Basic detection for head function (non-hook context)
    const lang =
      typeof window !== "undefined" && window.localStorage.getItem("asaan-lang") === "en"
        ? "en"
        : "de";
    const t = TRANSLATIONS[lang];
    return {
      meta: [
        { title: t.meta.home_title },
        { name: "description", content: t.meta.home_desc },
        { property: "og:title", content: t.meta.home_title },
        { property: "og:description", content: t.meta.home_desc },
      ],
    };
  },
  component: Index,
});

/* Framer Motion variants for staggered section reveals */
const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const statItem = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

function Index() {
  const { t } = useLang();
  const STATS = [
    { v: "4mo", l: t.stats.ramp },
    { v: "184%", l: t.stats.lift },
    { v: "62%", l: t.stats.rate },
    { v: "0€", l: t.stats.risk },
  ];

  return (
    <div className="min-h-screen bg-background page-transition">
      <SiteHeader />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(80% 60% at 50% 0%, oklch(0.94 0.07 90 / 0.7), transparent 70%)",
          }}
        />
        <div className="mx-auto max-w-7xl px-5 md:px-8 pt-8 sm:pt-10 md:pt-16 pb-14 md:pb-24 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="chip-soft"
            >
              <Sparkles size={12} /> {t.hero.chip}
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="mt-5 font-display font-bold tracking-tight text-3xl sm:text-5xl md:text-6xl xl:text-7xl leading-[1.02]"
            >
              {t.hero.title_a}
              <em className="font-display italic text-primary">
                {t.hero.title_em}
              </em>
              {t.hero.title_b}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mt-5 md:mt-6 max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed"
            >
              {t.hero.sub}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="mt-7 md:mt-8 flex flex-wrap items-center gap-3"
            >
              <Link to="/contact" className="cta-arrow btn-premium shimmer-trigger overflow-hidden">
                <div className="shimmer-overlay" />
                <span className="relative z-10 flex items-center gap-2">
                  {t.hero.cta_primary}
                  <span className="arrow">
                    <ArrowUpRight size={16} />
                  </span>
                </span>
              </Link>
              <Link to="/services" className="cta-ghost">
                {t.hero.cta_secondary}
              </Link>
            </motion.div>
          </div>

          <motion.div
            className="lg:col-span-5 relative"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            {/* Video frame with floating widgets */}
            <div className="relative h-[440px] sm:h-[520px] md:h-[560px] mx-auto max-w-[520px] lg:max-w-none">
              <div className="absolute inset-0 rounded-[1.75rem] md:rounded-[2rem] bg-primary overflow-hidden shadow-(--shadow-card)">
                <video
                  src={heroVideo}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster=""
                  aria-label="Marketing team building campaigns"
                  className="absolute inset-0 h-full w-full object-cover mix-blend-luminosity opacity-95"
                />
                <div className="absolute inset-0 bg-linear-to-tr from-primary/20 via-transparent to-transparent pointer-events-none" />
              </div>
              <HeroDashboard />
            </div>
          </motion.div>
        </div>

      </section>


      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
      >
        <PayPerAppointment />
      </motion.div>

      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
      >
        <ServiceGrid />
      </motion.div>

      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
      >
        <SocialProof />
      </motion.div>

      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
      >
        <TeamSection hideBottomImages={true} />
      </motion.div>

      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
      >
        <HomeFAQ />
      </motion.div>

      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
      >
        <CareerPreview />
      </motion.div>

      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
      >
        <FinalCta />
      </motion.div>

      <SiteFooter />
    </div>
  );
}
