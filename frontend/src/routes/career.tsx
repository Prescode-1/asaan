import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useSpring } from "framer-motion";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Mail, Sparkles } from "lucide-react";
import { useLang } from "@/i18n/LangContext";
import { TRANSLATIONS } from "@/i18n/translations";

export const Route = createFileRoute("/career")({
  head: () => {
    const lang =
      typeof window !== "undefined" && window.localStorage.getItem("asaan-lang") === "en"
        ? "en"
        : "de";
    const t = TRANSLATIONS[lang];
    return {
      meta: [
        { title: t.meta.career_title },
        { name: "description", content: t.meta.career_desc },
        { property: "og:title", content: t.meta.career_title },
        { property: "og:description", content: t.meta.career_desc },
      ],
    };
  },
  component: CareerPage,
});

function CareerPage() {
  const { t } = useLang();
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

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

      <section className="mx-auto max-w-7xl px-5 md:px-8 py-16 md:py-24">
        <motion.div 
          initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-[1.5rem] md:rounded-[2rem] surface-soft border border-border p-8 sm:p-10 md:p-14 grid lg:grid-cols-12 gap-10 items-center"
        >
          <div className="lg:col-span-7">
            <span className="chip-soft">{t.career.chip}</span>
            <h1 className="mt-5 font-display font-bold tracking-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.02]">
              {t.career.title}
            </h1>
            <p className="mt-6 text-muted-foreground text-base md:text-lg leading-relaxed">{t.career.sub}</p>
          </div>

          <div className="lg:col-span-5 rounded-3xl bg-card border border-border p-8 md:p-10 text-center shadow-xl">
            <div className="mx-auto h-14 w-14 rounded-full bg-primary flex items-center justify-center">
              <Sparkles size={22} className="text-foreground" />
            </div>
            <h2 className="mt-5 text-xl md:text-2xl font-bold">{t.career.no_roles}</h2>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              {t.career.no_roles_sub}
            </p>
            <div className="mt-8 flex flex-col items-center gap-4">
              <a href="mailto:kontakt@a-saan.com" className="cta-arrow w-full justify-center">
                {t.career.btn}{" "}
                <span className="arrow">
                  <Mail size={14} />
                </span>
              </a>
              <p className="text-xs text-muted-foreground">
                {t.career.or}{" "}
                <Link to="/contact" className="underline hover:text-primary transition">
                  {t.career.contact}
                </Link>
                .
              </p>
            </div>
          </div>
        </motion.div>
      </section>
      <SiteFooter />
    </div>
  );
}
