import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { useLang } from "@/i18n/LangContext";

export function CareerPreview() {
  const { t } = useLang();
  return (
    <section className="mx-auto max-w-7xl px-5 md:px-8 py-16 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="rounded-[1.5rem] md:rounded-[2rem] surface-soft border border-border p-8 sm:p-10 md:p-14 grid lg:grid-cols-12 gap-10 items-center"
      >
        <div className="lg:col-span-7">
          <span className="chip-soft">{t.career_preview.chip}</span>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.05] tracking-tight">
            {t.career_preview.title}
          </h2>
          <p className="mt-5 text-muted-foreground max-w-md">{t.career_preview.sub}</p>
          <Link to="/career" className="cta-arrow mt-7 inline-flex">
            {t.career_preview.cta} <span className="arrow"><ArrowUpRight size={16} /></span>
          </Link>
        </div>
        
        <div className="lg:col-span-5 rounded-3xl bg-card border border-border p-8 md:p-10 text-center shadow-lg">
          <div className="mx-auto h-12 w-12 rounded-full bg-primary flex items-center justify-center">
            <Sparkles size={20} className="text-foreground" />
          </div>
          <h3 className="mt-5 text-xl font-bold">{t.career.no_roles}</h3>
          <p className="mt-3 text-xs text-muted-foreground leading-relaxed">
            {t.career.no_roles_sub}
          </p>
        </div>
      </motion.div>
    </section>
  );
}
