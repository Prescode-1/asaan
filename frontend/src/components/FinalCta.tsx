import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "@/i18n/LangContext";

export function FinalCta() {
  const { t } = useLang();
  return (
    <section className="mx-auto max-w-7xl px-5 md:px-8 py-16 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.6 }}
        className="rounded-[1.5rem] md:rounded-[2rem] bg-foreground text-background p-8 sm:p-10 md:p-14 relative overflow-hidden"
      >
        <div className="absolute -right-20 -bottom-20 h-64 w-64 md:h-72 md:w-72 rounded-full bg-primary blur-3xl opacity-50" />
        <div className="relative max-w-2xl">
          <span className="chip">{t.cta_block.chip}</span>
          <h2 className="mt-5 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.05] tracking-tight">
            {t.cta_block.title}
          </h2>
          <p className="mt-5 text-background/70">{t.cta_block.sub}</p>
          <Link to="/contact" className="cta-arrow mt-8 inline-flex bg-primary text-foreground hover:opacity-90">
            {t.cta_block.button}
            <span className="arrow bg-foreground text-primary"><ArrowUpRight size={16} /></span>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
