import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight, Repeat, Bot, BarChart3, Calendar } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ServiceGrid } from "@/components/ServiceGrid";
import { PayPerAppointment } from "@/components/PayPerAppointment";
import { FinalCta } from "@/components/FinalCta";
import heroPortrait from "@/assets/hero-portrait.png";
import { useLang } from "@/i18n/LangContext";
import { TRANSLATIONS } from "@/i18n/translations";

export const Route = createFileRoute("/services")({
  head: () => {
    const lang =
      typeof window !== "undefined" && window.localStorage.getItem("asaan-lang") === "en"
        ? "en"
        : "de";
    const t = TRANSLATIONS[lang];
    return {
      meta: [
        { title: t.meta.services_title },
        { name: "description", content: t.meta.services_desc },
        { property: "og:title", content: t.meta.services_title },
        { property: "og:description", content: t.meta.services_desc },
      ],
    };
  },
  component: ServicesPage,
});

function ServicesPage() {
  const { t } = useLang();

  const PILLARS = [
    { n: "01", icon: BarChart3, t: t.services_page.pillars[0].t, d: t.services_page.pillars[0].d },
    { n: "02", icon: Bot, t: t.services_page.pillars[1].t, d: t.services_page.pillars[1].d },
  ];

  const PREDICTABILITY = [
    { icon: Repeat, t: t.services_page.pred_items[0].t, d: t.services_page.pred_items[0].d },
    { icon: Calendar, t: t.services_page.pred_items[1].t, d: t.services_page.pred_items[1].d },
    { icon: BarChart3, t: t.services_page.pred_items[2].t, d: t.services_page.pred_items[2].d },
  ];

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(70% 50% at 50% 0%, oklch(0.94 0.07 90 / 0.7), transparent 70%)",
          }}
        />
        <div className="mx-auto max-w-7xl px-5 md:px-8 pt-12 md:pt-14 pb-8 md:pb-12">
          <span className="chip-soft">{t.services_page.chip}</span>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-5 font-display font-bold tracking-tight text-4xl sm:text-5xl md:text-6xl leading-[1.02] max-w-4xl"
          >
            {t.services_page.title_a}
            <em className="italic text-primary">{t.services_page.title_em}</em>
            {t.services_page.title_b}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 max-w-2xl text-muted-foreground text-base md:text-lg leading-relaxed"
            dangerouslySetInnerHTML={{
              __html: t.services_page.sub
                .replace(
                  "regularly and predictably",
                  '<strong class="text-foreground">regularly and predictably</strong>',
                )
                .replace(
                  "regelmäßig und planbar",
                  '<strong class="text-foreground">regelmäßig und planbar</strong>',
                ),
            }}
          />
          <div className="mt-7 md:mt-8 flex flex-wrap gap-3">
            <Link to="/contact" className="cta-arrow">
              {t.services_page.cta_primary}{" "}
              <span className="arrow">
                <ArrowUpRight size={16} />
              </span>
            </Link>
            <Link to="/about" className="cta-ghost">
              {t.services_page.cta_secondary}
            </Link>
          </div>
        </div>
      </section>

      <PayPerAppointment />

      {/* Featured Visual Section */}
      <section className="mx-auto max-w-7xl px-5 md:px-8 py-10 md:py-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="rounded-[2.5rem] overflow-hidden aspect-video md:aspect-21/9 border border-border shadow-2xl relative image-blend-container image-grain border-premium group"
        >
          <img
            src={heroPortrait}
            alt="Strategic growth session"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-linear-to-t from-background/80 via-transparent to-transparent flex items-end p-8 md:p-12">
            <p className="text-sm font-medium tracking-wider uppercase text-primary drop-shadow-sm">
              Strategic Excellence
            </p>
          </div>
        </motion.div>
      </section>

      <ServiceGrid />

      {/* Two pillars */}
      <section className="mx-auto max-w-7xl px-5 md:px-8 py-16 md:py-20 grid md:grid-cols-2 gap-5 md:gap-6">
        {PILLARS.map((b, i) => (
          <motion.div
            key={b.n}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="rounded-3xl bg-card border border-border p-8 shadow-(--shadow-card) transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-2xl bg-primary flex items-center justify-center">
                <b.icon size={18} />
              </div>
              <span className="text-xs font-semibold tracking-[0.2em] text-primary">{b.n}</span>
            </div>
            <h2 className="mt-4 text-2xl md:text-3xl font-bold tracking-tight">{b.t}</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">{b.d}</p>
          </motion.div>
        ))}
      </section>

      {/* Predictability */}
      <section className="surface-soft py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="max-w-2xl">
            <span className="chip-soft">{t.services_page.pred_chip}</span>
            <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.05]">
              {t.services_page.pred_title}
            </h2>
            <p className="mt-5 text-muted-foreground text-base md:text-lg leading-relaxed">
              {t.services_page.pred_sub}
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {PREDICTABILITY.map((p, i) => (
              <motion.div
                key={p.t}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-3xl bg-card border border-border p-6"
              >
                <div className="h-11 w-11 rounded-2xl bg-primary flex items-center justify-center">
                  <p.icon size={18} />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{p.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
      <SiteFooter />
    </div>
  );
}
