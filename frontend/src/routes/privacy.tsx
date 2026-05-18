import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { motion, useScroll, useSpring } from "framer-motion";
import { useLang } from "@/i18n/LangContext";
import { TRANSLATIONS } from "@/i18n/translations";

export const Route = createFileRoute("/privacy")({
  head: () => {
    const lang = (typeof window !== "undefined" && window.localStorage.getItem("asaan-lang") === "en") ? "en" : "de";
    const t = TRANSLATIONS[lang];
    return {
      meta: [
        { title: t.meta.privacy_title },
        { name: "description", content: t.meta.privacy_desc },
        { property: "og:title", content: t.meta.privacy_title },
        { property: "og:description", content: t.meta.privacy_desc },
      ],
    };
  },
  component: PrivacyPage,
});

function PrivacyPage() {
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

      <section className="mx-auto max-w-3xl px-5 md:px-8 pt-14 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
        <span className="chip-soft">{t.legal.chip}</span>
        <h1 className="mt-5 font-display font-bold tracking-tight text-4xl md:text-5xl leading-none">
          {t.legal.privacy_title}
        </h1>
        <div className="mt-8 space-y-6 text-foreground/90 leading-relaxed">
          <p className="text-muted-foreground">
            {t.legal.privacy_intro}
          </p>
          {t.legal.privacy_items.map(({ h, p }) => (
            <div key={h}>
              <h2 className="text-lg font-semibold">{h}</h2>
              <p className="mt-2 text-muted-foreground" dangerouslySetInnerHTML={{ __html: p }} />
            </div>
          ))}
        </div>
        </motion.div>
      </section>
      <SiteFooter />
    </div>
  );
}
