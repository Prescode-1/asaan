import { motion, useScroll, useTransform } from "framer-motion";
import { useLang } from "@/i18n/LangContext";
import { useRef } from "react";

const LOGOS = [
  "Klein Logistik",
  "BauTech GmbH",
  "Studio Fenix",
  "Sparhaus Berlin",
  "NordCare",
  "Velo+",
  "Atelier Mond",
  "Helios Bau",
];

export function LogoMarquee() {
  const { t } = useLang();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

  return (
    <div ref={ref} className="overflow-hidden border-y border-border bg-background/50 py-5 md:py-6">
      <p className="text-center text-[10px] md:text-[11px] tracking-[0.18em] uppercase text-muted-foreground mb-4">
        {t.social.chip}
      </p>
      <motion.div style={{ x }} className="flex gap-10 md:gap-14 whitespace-nowrap">
        {[...LOGOS, ...LOGOS, ...LOGOS].map((l, i) => (
          <span
            key={i}
            className="text-sm md:text-lg font-display font-semibold tracking-tight text-muted-foreground/80"
          >
            {l}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
