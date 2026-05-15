import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowUpRight, Target, Zap, Heart, Award, Globe2, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { TeamSection } from "@/components/TeamSection";
import growthChart from "@/assets/growth-chart.webp";
import { useLang } from "@/i18n/LangContext";
import { TRANSLATIONS } from "@/i18n/translations";

export const Route = createFileRoute("/about")({
  head: () => {
    const lang =
      typeof window !== "undefined" && window.localStorage.getItem("asaan-lang") === "en"
        ? "en"
        : "de";
    const t = TRANSLATIONS[lang];
    return {
      meta: [
        { title: t.meta.about_title },
        { name: "description", content: t.meta.about_desc },
        { property: "og:title", content: t.meta.about_title },
        { property: "og:description", content: t.meta.about_desc },
      ],
    };
  },
  component: AboutPage,
});

function AboutPage() {
  const { t } = useLang();
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const VALUES = [
    { icon: Target, t: t.about.values[0].t, d: t.about.values[0].d },
    { icon: ShieldCheck, t: t.about.values[1].t, d: t.about.values[1].d },
    { icon: Zap, t: t.about.values[2].t, d: t.about.values[2].d },
    { icon: Heart, t: t.about.values[3].t, d: t.about.values[3].d },
    { icon: Globe2, t: t.about.values[4].t, d: t.about.values[4].d },
    { icon: Award, t: t.about.values[5].t, d: t.about.values[5].d },
  ];

  return (
    <div className="min-h-screen bg-background relative">
      <SiteHeader />
      
      {/* Growth Line SVG */}
      <div className="absolute left-4 md:left-12 top-0 bottom-0 w-px hidden lg:block pointer-events-none z-10">
        <motion.div 
          className="w-full bg-primary origin-top"
          style={{ scaleY, height: "100%" }}
        />
      </div>

      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(70% 50% at 50% 0%, oklch(0.94 0.07 90 / 0.7), transparent 70%)",
          }}
        />
        <div className="mx-auto max-w-7xl px-5 md:px-8 pt-12 md:pt-16 pb-16 md:pb-24">
          <span className="chip-soft">{t.about.chip}</span>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-5 max-w-4xl font-display font-bold tracking-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.02]"
          >
            {t.about.title_a}
            <em className="italic text-primary">{t.about.title_em}</em>
            {t.about.title_b}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 max-w-2xl text-sm md:text-base text-muted-foreground leading-relaxed"
            dangerouslySetInnerHTML={{
              __html: t.about.sub
                .replace(
                  "booked meetings",
                  '<strong class="text-foreground">booked meetings</strong>',
                )
                .replace(
                  "pay-per-appointment",
                  '<strong class="text-foreground">pay-per-appointment</strong>',
                )
                .replace("gebuchte Termine", '<strong class="text-foreground">gebuchte Termine</strong>')
                .replace(
                  "Pay-per-Appointment",
                  '<strong class="text-foreground">Pay-per-Appointment</strong>',
                ),
            }}
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact" className="cta-arrow">
              {t.about.cta_primary}{" "}
              <span className="arrow">
                <ArrowUpRight size={16} />
              </span>
            </Link>
            <Link to="/services" className="cta-ghost">
              {t.about.cta_secondary}
            </Link>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 md:px-8 py-12 md:py-20 grid lg:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ 
            duration: 0.8, 
            ease: [0.16, 1, 0.3, 1],
            scale: { type: "spring", stiffness: 100, damping: 15 }
          }}
          whileHover={{ 
            rotateY: 5, 
            rotateX: -5, 
            scale: 1.02,
            transition: { duration: 0.4, ease: "easeOut" } 
          }}
          className="rounded-[3rem] overflow-hidden aspect-square group flex items-center justify-center bg-card border border-border shadow-soft relative perspective-[1000px] float-slow"
          style={{
            background: "radial-gradient(circle at 30% 30%, oklch(1 0 0), oklch(0.96 0.02 90))"
          }}
        >
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,oklch(0.83_0.16_85/0.15),transparent_70%)] pointer-events-none" />
          
          {/* Shimmer Overlay */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none z-20">
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1500 ease-in-out" />
          </div>

          <img
            src={growthChart}
            alt="Growth Chart with Euro"
            className="h-[82%] w-[82%] object-contain transition-transform duration-700 group-hover:scale-[1.08] relative z-10 drop-shadow-2xl"
            loading="lazy"
          />
          
          {/* Interactive Glow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 pointer-events-none" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="chip-soft">{t.about.story_chip}</span>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold tracking-tight">
            {t.about.story_title}
          </h2>
          <div className="mt-5 space-y-4 text-muted-foreground leading-relaxed">
            <p>{t.about.story_p1}</p>
            <p>{t.about.story_p2}</p>
            <p>{t.about.story_p3}</p>
          </div>
        </motion.div>
      </section>
      <section className="surface-soft py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="max-w-2xl">
            <span className="chip-soft">{t.about.values_chip}</span>
            <h2 className="mt-4 text-3xl md:text-5xl font-bold tracking-tight leading-[1.05]">
              {t.about.values_title}
            </h2>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.t}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="rounded-3xl bg-card border border-border p-6 hover:shadow-(--shadow-card) transition-all hover:-translate-y-1"
              >
                <div className="h-11 w-11 rounded-2xl bg-primary flex items-center justify-center">
                  <v.icon size={18} />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{v.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{v.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <TeamSection hideBottomImages={true} />
      <section className="mx-auto max-w-7xl px-5 md:px-8 py-16 md:py-20">
        <div className="rounded-[2rem] bg-foreground text-background p-8 md:p-14 text-center relative overflow-hidden">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary blur-3xl opacity-50" />
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">{t.about.cta_title}</h2>
          <p className="mt-4 text-background/70 max-w-xl mx-auto">{t.about.cta_sub}</p>
          <Link
            to="/contact"
            className="cta-arrow mt-8 inline-flex bg-primary text-foreground hover:opacity-90"
          >
            {t.about.cta_button}
            <span className="arrow bg-foreground text-primary">
              <ArrowUpRight size={16} />
            </span>
          </Link>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
