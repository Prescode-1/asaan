import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { Linkedin, Instagram, ArrowUpRight } from "lucide-react";
import edriss from "@/assets/team-edriss.webp";
import { useLang } from "@/i18n/LangContext";

const cardVariants = {
  hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.6,
      delay: i * 0.1,
      ease: "easeOut",
    },
  }),
};

const FOUNDER = {
  name: "Edriss",
  role: "CEO & Founder - Performance & Growth",
  img: edriss,
  linkedin: "https://linkedin.com/in/edriss-akbari",
  instagram: "https://www.instagram.com/edi.akba",
};

export function TeamSection({ hideBottomImages = false }: { hideBottomImages?: boolean } = {}) {
  const { t } = useLang();
  return (
    <section className="mx-auto max-w-7xl px-5 md:px-8 py-16 md:py-20">
      <div className="mb-10 md:mb-12 max-w-3xl">
        <span className="chip-soft">{t.team.chip}</span>
        <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.05] tracking-tight">
          {t.team.title}
        </h2>
        <p className="mt-5 text-muted-foreground text-base md:text-lg">{t.team.sub}</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12 items-start">
        {/* Left Side: Founder Card */}
        <motion.article
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0}
          className="group rounded-3xl bg-card border border-border overflow-hidden lg:col-span-4 max-w-sm mx-auto lg:max-w-none w-full"
        >
          <div className="aspect-4/5 overflow-hidden bg-muted">
            <img
              src={FOUNDER.img}
              alt={`${FOUNDER.name}, ${FOUNDER.role} at asaan`}
              width={800}
              height={1024}
              loading="lazy"
              className="h-full w-full transition-transform duration-700 group-hover:scale-[1.02] object-bottom scale-[0.92] object-contain"
            />
          </div>
          <div className="p-5 md:p-6 flex items-start justify-between gap-4">
            <div>
              <h3 className="text-lg md:text-xl font-semibold">{FOUNDER.name}</h3>
              <p className="mt-1 text-xs md:text-sm text-muted-foreground">{FOUNDER.role}</p>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={FOUNDER.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full bg-background border border-border hover:bg-primary transition shadow-xs hover:shadow-md"
                aria-label={`${FOUNDER.name} LinkedIn`}
              >
                <Linkedin size={14} />
              </a>
              <a
                href={FOUNDER.instagram}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full bg-background border border-border hover:bg-primary transition shadow-xs hover:shadow-md"
                aria-label={`${FOUNDER.name} Instagram`}
              >
                <Instagram size={14} />
              </a>
            </div>
          </div>
        </motion.article>

        {/* Right Side: Bio and Info */}
        <div className="lg:col-span-8 space-y-6">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold font-display">{t.team.bioName}</h3>
            <p className="text-primary font-medium mt-1">{t.team.bioRole}</p>
          </div>
          <div className="space-y-4 text-muted-foreground text-base md:text-lg leading-relaxed">
            <p>{t.team.bioP1}</p>
            <p>{t.team.bioP2}</p>
            <p>{t.team.bioP3}</p>
            <p className="font-semibold text-foreground">{t.team.bioP4}</p>
          </div>
          <div className="pt-2">
            <Link to="/contact" className="cta-arrow btn-premium shimmer-trigger overflow-hidden inline-flex">
              <div className="shimmer-overlay" />
              <span className="relative z-10 flex items-center gap-2">
                {t.team.bioBtn}
                <span className="arrow">
                  <ArrowUpRight size={16} />
                </span>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
