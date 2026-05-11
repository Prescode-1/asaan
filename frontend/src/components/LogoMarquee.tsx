import { motion } from "framer-motion";
import { useLang } from "@/i18n/LangContext";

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
  return (
    <div className="overflow-hidden border-y border-border bg-background/50 py-5 md:py-6">
      <p className="text-center text-[10px] md:text-[11px] tracking-[0.18em] uppercase text-muted-foreground mb-4">
        {t.social.chip}
      </p>
      <motion.div className="marquee-track flex gap-10 md:gap-14 whitespace-nowrap">
        {[...LOGOS, ...LOGOS].map((l, i) => (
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
