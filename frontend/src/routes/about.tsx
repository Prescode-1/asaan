import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight, Target, Zap, Heart, Award, Globe2, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { TeamSection } from "@/components/TeamSection";
import collab from "@/assets/team-collab.png";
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

  const VALUES = [
    { icon: Target, t: t.about.values[0].t, d: t.about.values[0].d },
    { icon: ShieldCheck, t: t.about.values[1].t, d: t.about.values[1].d },
    { icon: Zap, t: t.about.values[2].t, d: t.about.values[2].d },
    { icon: Heart, t: t.about.values[3].t, d: t.about.values[3].d },
    { icon: Globe2, t: t.about.values[4].t, d: t.about.values[4].d },
    { icon: Award, t: t.about.values[5].t, d: t.about.values[5].d },
  ];

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* Hero */}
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
            className="mt-5 max-w-4xl font-display font-bold tracking-tight text-4xl sm:text-5xl md:text-7xl leading-[1.02]"
          >
            {t.about.title_a}
            <em className="italic text-primary">{t.about.title_em}</em>
            {t.about.title_b}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 max-w-2xl text-base md:text-lg text-muted-foreground leading-relaxed"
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
                .replace(
                  "gebuchte Termine",
                  '<strong class="text-foreground">gebuchte Termine</strong>',
                )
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

      {/* Story */}
      <section className="mx-auto max-w-7xl px-5 md:px-8 py-12 md:py-20 grid lg:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-[2rem] overflow-hidden aspect-4/5 sm:aspect-5/4 lg:aspect-4/5 image-blend-container image-grain border border-border border-premium group"
        >
          <img
            src={collab}
            alt="asaan architects collaborating in studio"
            width={1200}
            height={1500}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            loading="lazy"
          />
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

      {/* Values */}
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

      <TeamSection />

      {/* CTA */}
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
