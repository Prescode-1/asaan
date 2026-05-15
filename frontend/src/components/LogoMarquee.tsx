import { motion, useScroll, useTransform } from "framer-motion";
import { useLang } from "@/i18n/LangContext";
import { useRef } from "react";

// Import Assets
import gutesLogo from "../assets/Company/Gutes Set/logo 1.webp";
import lungoLogo from "../assets/Company/Lungo/Logo 2.webp";
import nextgenLogo from "../assets/Company/Nextgen/logo 3.webp";
import vierwandeLogo from "../assets/Company/Vierwande/logo 4.webp";

const CLIENT_LOGOS = [
  { name: "Gutes Set", src: gutesLogo },
  { name: "Lungo", src: lungoLogo },
  { name: "Nextgen", src: nextgenLogo },
  { name: "Vierwande", src: vierwandeLogo },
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
    <div ref={ref} className="overflow-hidden border-y border-border bg-background/50 py-6 md:py-8">
      <p className="text-center text-[10px] md:text-[11px] tracking-[0.18em] uppercase text-muted-foreground mb-6">
        {t.social.chip}
      </p>
      <div className="relative flex overflow-hidden group">
        {/* We use an extra wrapper to ensure continuous scrolling if needed, but framer-motion x offset works well */}
        <motion.div style={{ x }} className="flex gap-16 md:gap-24 px-8 items-center whitespace-nowrap min-w-max">
          {[...CLIENT_LOGOS, ...CLIENT_LOGOS, ...CLIENT_LOGOS, ...CLIENT_LOGOS, ...CLIENT_LOGOS].map((logo, i) => (
            <img
              key={i}
              src={logo.src}
              alt={logo.name}
              className="h-7 md:h-10 w-auto object-contain opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300"
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}
