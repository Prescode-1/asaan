import { motion, AnimatePresence } from "framer-motion";
import { useLang } from "@/i18n/LangContext";
import { useState } from "react";
import { Play, X } from "lucide-react";

// Import Assets
import gutesLogo from "../assets/Company/Gutes Set/logo 1.png";
import gutesAd from "../assets/Company/Gutes Set/ad 1.mp4";
import gutesReel from "../assets/Company/Gutes Set/reel 1.mp4";

import lungoLogo from "../assets/Company/Lungo/Logo 2.png";
import lungoAd from "../assets/Company/Lungo/ad 2.mp4";
import lungoReel from "../assets/Company/Lungo/reel 2.mov";

import nextgenLogo from "../assets/Company/Nextgen/logo 3.jpg";
import nextgenAd from "../assets/Company/Nextgen/ad 3.mp4";
import nextgenReel from "../assets/Company/Nextgen/reel 3.mp4";

import vierwandeLogo from "../assets/Company/Vierwande/logo 4.jpg";
import vierwandeAd from "../assets/Company/Vierwande/ad 4.mp4";
import vierwandeReel from "../assets/Company/Vierwande/reel 4.mp4";

type Creative = {
  label: string;
  type: "reel" | "ad";
  path: string;
  tone: "warm" | "cool" | "bold";
};

type Client = {
  company: string;
  logo: string;
  creatives: Creative[];
};

const CLIENTS: Client[] = [
  {
    company: "Gutes Set",
    logo: gutesLogo,
    creatives: [
      { label: "Ad Video", type: "ad", path: gutesAd, tone: "warm" },
      { label: "Reel Video", type: "reel", path: gutesReel, tone: "cool" },
    ],
  },
  {
    company: "Lungo",
    logo: lungoLogo,
    creatives: [
      { label: "Ad Video", type: "ad", path: lungoAd, tone: "cool" },
      { label: "Reel Video", type: "reel", path: lungoReel, tone: "bold" },
    ],
  },
  {
    company: "Nextgen",
    logo: nextgenLogo,
    creatives: [
      { label: "Ad Video", type: "ad", path: nextgenAd, tone: "bold" },
      { label: "Reel Video", type: "reel", path: nextgenReel, tone: "warm" },
    ],
  },
  {
    company: "Vierwande",
    logo: vierwandeLogo,
    creatives: [
      { label: "Ad Video", type: "ad", path: vierwandeAd, tone: "warm" },
      { label: "Reel Video", type: "reel", path: vierwandeReel, tone: "cool" },
    ],
  },
];

const toneClass: Record<Creative["tone"], string> = {
  warm: "from-primary-soft to-primary/40",
  cool: "from-accent to-secondary",
  bold: "from-foreground/90 to-foreground text-background",
};

export function SocialProof() {
  const { lang } = useLang();
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  const heading =
    lang === "de"
      ? "4 Unternehmen, die mit dem asaan-System wachsen."
      : "4 Companies already growing with the asaan system.";
  const chip = lang === "de" ? "Vertraut von Gründern" : "Trusted by founders";
  const sub =
    lang === "de"
      ? "Eine Auswahl an Marken, für die wir Anzeigen entwickeln, schalten und optimieren."
      : "A selection of brands we build, run and optimise creative for.";
  const featuredLabel =
    lang === "de" ? "Beste Creatives" : "Featured creatives";

  return (
    <section className="surface-soft py-20 overflow-hidden relative">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="max-w-3xl">
          <span className="chip-soft">{chip}</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold leading-[1.05] tracking-tight">
            {heading}
          </h2>
          <p className="mt-4 text-muted-foreground text-base md:text-lg">
            {sub}
          </p>
        </div>
      </div>

      <div className="mt-12 relative">
        <div className="flex gap-5 px-5 md:px-8 overflow-hidden">
          <motion.div
            animate={{ x: ["0%", "-100%"] }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex gap-5 shrink-0"
          >
            {[...CLIENTS, ...CLIENTS, ...CLIENTS].map((c, idx) => (
              <article
                key={`${c.company}-${idx}`}
                className="w-[320px] shrink-0 rounded-3xl bg-card border border-border p-6 hover:shadow-(--shadow-card) transition group"
              >
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-2xl bg-muted overflow-hidden flex items-center justify-center p-2">
                    <img src={c.logo} alt={c.company} className="h-full w-full object-contain" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display font-semibold truncate">
                      {c.company}
                    </p>
                    <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
                      Client
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
                  {featuredLabel}
                </p>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {c.creatives.map((cv, k) => (
                    <CreativeCard key={k} creative={cv} onOpenVideo={() => setActiveVideo(cv.path)} />
                  ))}
                </div>
              </article>
            ))}
          </motion.div>
        </div>

        {/* Gradient overlays to fade the edges */}
        <div className="absolute inset-y-0 left-0 w-24 bg-linear-to-r from-background to-transparent pointer-events-none z-10" />
        <div className="absolute inset-y-0 right-0 w-24 bg-linear-to-l from-background to-transparent pointer-events-none z-10" />
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-5 bg-background/80 backdrop-blur-xl"
            onClick={() => setActiveVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-lg w-full aspect-9/16 bg-black rounded-3xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveVideo(null)}
                className="absolute top-4 right-4 z-10 h-10 w-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-white/20 transition"
              >
                <X size={20} />
              </button>
              <video
                src={activeVideo}
                className="w-full h-full object-contain"
                controls
                autoPlay
                muted
                playsInline
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function CreativeCard({ creative, onOpenVideo }: { creative: Creative; onOpenVideo: () => void }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onOpenVideo}
      className="relative aspect-9/16 rounded-xl overflow-hidden group/item cursor-pointer text-left"
    >
      <div className={`absolute inset-0 bg-linear-to-br ${toneClass[creative.tone]} opacity-90 group-hover/item:opacity-100 transition-opacity`} />
      
      {isHovered && (
        <motion.video 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          src={creative.path} 
          className="absolute inset-0 w-full h-full object-cover"
          muted
          loop
          autoPlay
          playsInline
          preload="metadata"
        />
      )}

      <div className="absolute inset-0 flex flex-col justify-between p-3">
        <div className="flex justify-end">
          <div className="h-6 w-6 rounded-full bg-background/20 backdrop-blur-md flex items-center justify-center">
            <Play size={10} className="fill-current ml-0.5" />
          </div>
        </div>
        <span className="text-[11px] font-medium z-10">{creative.label}</span>
      </div>
    </button>
  );
}
