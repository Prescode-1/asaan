import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "@/i18n/LangContext";

export function FinalCta() {
  const { t } = useLang();
  return (
    <section className="mx-auto max-w-7xl px-5 md:px-8 py-16 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 30, filter: "blur(15px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="rounded-[1.5rem] md:rounded-[2rem] bg-foreground text-background p-8 sm:p-10 md:p-14 relative overflow-hidden"
      >
        {/* Animated glow orb */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-20 -bottom-20 h-64 w-64 md:h-72 md:w-72 rounded-full bg-primary blur-3xl"
        />
        {/* Second orb for depth */}
        <motion.div
          animate={{
            scale: [1.1, 0.9, 1.1],
            opacity: [0.2, 0.35, 0.2],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute -left-16 -top-16 h-48 w-48 rounded-full bg-primary blur-3xl"
        />
        <div className="relative max-w-2xl">
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="chip"
          >
            {t.cta_block.chip}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-5 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.05] tracking-tight"
          >
            {t.cta_block.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-5 text-background/70"
          >
            {t.cta_block.sub}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <Link
              to="/contact"
              className="cta-arrow mt-8 inline-flex bg-primary text-foreground hover:opacity-90 btn-premium shimmer-trigger overflow-hidden"
            >
              <div className="shimmer-overlay" />
              <span className="relative z-10 flex items-center gap-2">
                {t.cta_block.button}
                <span className="arrow bg-foreground text-primary">
                  <ArrowUpRight size={16} />
                </span>
              </span>
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
