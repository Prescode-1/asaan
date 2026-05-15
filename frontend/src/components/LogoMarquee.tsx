import { motion } from "framer-motion";
import { useLang } from "@/i18n/LangContext";

// Import Assets
import gutesLogo from "../assets/Company/Gutes Set/logo 1.webp";
import lungoLogo from "../assets/Company/Lungo/Logo 2.webp";
import nextgenLogo from "../assets/Company/Nextgen/logo 3.webp";
import vierwandeLogo from "../assets/Company/Vierwande/logo 4.webp";

const CLIENT_LOGOS = [
  { name: "Gutes Set", src: gutesLogo, customClass: "h-10 md:h-16" },
  { name: "Lungo", src: lungoLogo, customClass: "h-14 md:h-[5.5rem]" },
  { name: "Nextgen", src: nextgenLogo, customClass: "h-6 md:h-10" },
  { name: "Vierwande", src: vierwandeLogo, customClass: "h-10 md:h-16" },
];

export function LogoMarquee() {
  const { t } = useLang();

  // Create a robust set of logos to ensure it spans wider than any screen
  const logoSet = [...CLIENT_LOGOS, ...CLIENT_LOGOS, ...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <div className="overflow-hidden border-y border-border bg-background/50 py-8 md:py-10 my-8 md:my-12">
      <p className="text-center text-[10px] md:text-[11px] tracking-[0.18em] uppercase text-muted-foreground mb-8">
        {t.social.chip}
      </p>
      <div className="relative flex overflow-hidden w-full group">
        {/* We animate to -50% to perfectly loop the two identical groups */}
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 35, ease: "linear", repeat: Infinity }}
          className="flex items-center w-max"
          style={{ willChange: "transform" }}
        >
          {/* Group 1 */}
          <div className="flex gap-16 md:gap-24 px-8 md:px-12 items-center w-max">
            {logoSet.map((logo, i) => (
              <img
                key={`g1-${i}`}
                src={logo.src}
                alt={logo.name}
                className={`${logo.customClass} w-auto object-contain opacity-70 grayscale-[0.4] hover:opacity-100 hover:grayscale-0 transition-all duration-300 shrink-0`}
              />
            ))}
          </div>
          {/* Group 2 (Exact Duplicate for seamless loop) */}
          <div className="flex gap-16 md:gap-24 px-8 md:px-12 items-center w-max">
            {logoSet.map((logo, i) => (
              <img
                key={`g2-${i}`}
                src={logo.src}
                alt={logo.name}
                className={`${logo.customClass} w-auto object-contain opacity-70 grayscale-[0.4] hover:opacity-100 hover:grayscale-0 transition-all duration-300 shrink-0`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
