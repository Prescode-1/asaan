import { motion } from "framer-motion";
import { Coins, ShieldCheck, CalendarCheck } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useLang } from "@/i18n/LangContext";

const itemVariants = {
  hidden: { opacity: 0, x: 40, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      delay: i * 0.15,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
};

export function PayPerAppointment() {
  const { t } = useLang();
  const ICONS = [Coins, CalendarCheck, ShieldCheck];

  return (
    <section className="mx-auto max-w-7xl px-5 md:px-8 py-16 md:py-20">
      <div className="rounded-[1.5rem] md:rounded-[2rem] bg-foreground text-background overflow-hidden relative">
        {/* Animated gradient orb */}
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.25, 0.4, 0.25],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            background:
              "radial-gradient(60% 60% at 80% 20%, oklch(0.83 0.16 85 / 0.5), transparent 60%)",
          }}
        />
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 p-6 sm:p-8 md:p-12 lg:p-14 relative">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="chip">{t.pay.chip}</span>
            <h2 className="mt-5 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.05] tracking-tight">
              {t.pay.title_a}
              <br />
              <span className="text-primary">{t.pay.title_b}</span>
            </h2>
            <p className="mt-5 text-base md:text-lg text-background/70 max-w-xl leading-relaxed">
              {t.pay.sub}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="cta-arrow bg-primary text-foreground hover:opacity-90"
              >
                {t.pay.cta}
                <span className="arrow bg-foreground text-primary">→</span>
              </Link>
            </div>
          </motion.div>

          <div className="grid gap-4">
            {t.pay.items.map((item, i) => {
              const Icon = ICONS[i] ?? Coins;
              return (
                <motion.div
                  key={item.t}
                  custom={i}
                  variants={itemVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  whileHover={{
                    scale: 1.02,
                    transition: { duration: 0.2 },
                  }}
                  className="rounded-2xl bg-background/5 border border-background/10 p-5 backdrop-blur hover:bg-background/10 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="h-11 w-11 rounded-xl bg-primary text-foreground flex items-center justify-center shrink-0">
                      <Icon size={18} />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold">{item.t}</h3>
                      <p className="mt-1 text-sm text-background/70">
                        {item.d}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
