import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight, Briefcase } from "lucide-react";
import { useLang } from "@/i18n/LangContext";

export function CareerPreview() {
  const { t } = useLang();
  return (
    <section className="mx-auto max-w-7xl px-5 md:px-8 py-16 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.6 }}
        className="rounded-[1.5rem] md:rounded-[2rem] surface-soft border border-border p-8 sm:p-10 md:p-14 grid md:grid-cols-2 gap-8 items-center"
      >
        <div>
          <span className="chip-soft">{t.career_preview.chip}</span>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.05] tracking-tight">
            {t.career_preview.title}
          </h2>
          <p className="mt-5 text-muted-foreground max-w-md">{t.career_preview.sub}</p>
          <Link to="/career" className="cta-arrow mt-7 inline-flex">
            {t.career_preview.cta} <span className="arrow"><ArrowUpRight size={16} /></span>
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {t.career_preview.roles.map((r, i) => (
            <motion.div
              key={r.t}
              initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }} transition={{ delay: i * 0.06, duration: 0.4 }}
              className="rounded-2xl bg-card border border-border p-4 hover:border-primary/60 transition"
            >
              <Briefcase size={16} className="text-primary" />
              <p className="mt-3 text-sm font-semibold">{r.t}</p>
              <p className="text-xs text-muted-foreground">{r.d}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
