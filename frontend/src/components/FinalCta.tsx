import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "@/i18n/LangContext";

export function FinalCta() {
  const { t } = useLang();
  return (
    <section className="mx-auto max-w-7xl px-5 md:px-8 py-16 md:py-20">
      <motion.div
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
          style={{
            willChange: "transform, opacity",
            transform: "translate3d(0, 0, 0)",
          }}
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
          style={{
            willChange: "transform, opacity",
            transform: "translate3d(0, 0, 0)",
          }}
        />
        <div className="relative max-w-2xl">
          <motion.span
            className="chip"
          >
            {t.cta_block.chip}
          </motion.span>
          <motion.h2
            className="mt-5 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.05] tracking-tight"
          >
            {t.cta_block.title}
          </motion.h2>
          <motion.p
            className="mt-5 text-background/70"
          >
            {t.cta_block.sub}
          </motion.p>
          <motion.div>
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
