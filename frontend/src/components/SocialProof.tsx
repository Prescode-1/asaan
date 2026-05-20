import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useLang } from "@/i18n/LangContext";


// Import Assets
import gutesLogo from "../assets/Company/Gutes Set/logo 1.webp";
import gutesAd from "../assets/Company/Gutes Set/ad 1.mp4";
import gutesReel from "../assets/Company/Gutes Set/reel 1.mp4";

import lungoLogo from "../assets/Company/Lungo/Logo 2.webp";
import lungoAd from "../assets/Company/Lungo/ad 2.mp4";
import lungoReel from "../assets/Company/Lungo/reel 2.mp4";

import nextgenLogo from "../assets/Company/Nextgen/logo 3.webp";
import nextgenAd from "../assets/Company/Nextgen/ad 3.mp4";
import nextgenReel from "../assets/Company/Nextgen/reel 3.mp4";

import vierwandeLogo from "../assets/Company/Vierwande/logo 4.webp";
const vierwandeAd = new URL("../assets/Company/Vierwande/ad 4 (2).mp4", import.meta.url).href;
const vierwandeReel = new URL("../assets/Company/Vierwande/reel 4 (2).mp4", import.meta.url).href;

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

export function SocialProof() {
  const { lang } = useLang();

  const heading =
    lang === "de"
      ? "Unternehmen, die mit dem asaan-System wachsen."
      : "Companies that are growing with the asaan system.";
  const chip = lang === "de" ? "GEMEINSAM MIT STARKEN PARTNERN" : "Trusted by founders";
  const sub =
    lang === "de"
      ? "Eine Auswahl an Marken, für die wir Anzeigen entwickeln, schalten und optimieren."
      : "A selection of brands we build, run and optimise creative for.";
  const featuredLabel = lang === "de" ? "Beste Creatives" : "Featured creatives";

  return (
    <section className="surface-soft py-20 overflow-hidden relative">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="max-w-3xl">
          <span className="chip-soft">{chip}</span>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.05] tracking-tight">
            {heading}
          </h2>
          <p className="mt-4 text-muted-foreground text-base md:text-lg">{sub}</p>
        </div>
      </div>

      <div className="mt-12 relative">
        <div className="flex overflow-hidden">
          <motion.div 
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 40, ease: "linear", repeat: Infinity }}
            className="flex items-center w-max"
            style={{ willChange: "transform" }}
          >
            {/* Group 1 */}
            <div className="flex gap-5 px-2.5 w-max">
              {CLIENTS.map((c, idx) => (
                <article
                  key={`g1-${c.company}-${idx}`}
                  className="w-[320px] shrink-0 rounded-3xl bg-card border border-border p-6 hover:shadow-(--shadow-card) transition group"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-2xl bg-muted overflow-hidden flex items-center justify-center p-2">
                      <img src={c.logo} alt={c.company} className="h-full w-full object-contain" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display font-semibold truncate">{c.company}</p>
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
                      <CreativeCard key={`g1-${idx}-${k}`} creative={cv} logo={c.logo} />
                    ))}
                  </div>
                </article>
              ))}
            </div>
            
            {/* Group 2 (Exact Duplicate for seamless loop) */}
            <div className="flex gap-5 px-2.5 w-max">
              {CLIENTS.map((c, idx) => (
                <article
                  key={`g2-${c.company}-${idx}`}
                  className="w-[320px] shrink-0 rounded-3xl bg-card border border-border p-6 hover:shadow-(--shadow-card) transition group"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-2xl bg-muted overflow-hidden flex items-center justify-center p-2">
                      <img src={c.logo} alt={c.company} className="h-full w-full object-contain" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display font-semibold truncate">{c.company}</p>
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
                      <CreativeCard key={`g2-${idx}-${k}`} creative={cv} logo={c.logo} />
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Gradient overlays to fade the edges */}
        <div className="absolute inset-y-0 left-0 w-24 bg-linear-to-r from-background to-transparent pointer-events-none z-10" />
        <div className="absolute inset-y-0 right-0 w-24 bg-linear-to-l from-background to-transparent pointer-events-none z-10" />
      </div>
    </section>
  );
}

function CreativeCard({ creative, logo }: { creative: Creative; logo: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Use IntersectionObserver to play/pause based on visibility
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Play video when it is intersecting (within rootMargin)
            const playPromise = video.play();
            if (playPromise !== undefined) {
              playPromise.catch((error) => {
                // Autoplay was prevented or video was paused before play finished
                console.debug("Autoplay prevented:", error);
              });
            }
          } else {
            // Pause video when off screen
            video.pause();
          }
        });
      },
      {
        // 200px margin so it starts loading/playing before it enters the viewport
        rootMargin: "200px",
        threshold: 0,
      }
    );

    observer.observe(video);

    // Also handle tab visibility change
    const handleVisibilityChange = () => {
      if (document.hidden) {
        video.pause();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      observer.unobserve(video);
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [creative.path]);

  return (
    <div className="relative aspect-9/16 rounded-xl overflow-hidden shadow-sm bg-muted flex items-center justify-center">
      {/* Logo as placeholder while video loads */}
      <img src={logo} alt="" className="w-8 h-8 opacity-10 absolute z-0" />

      <video
        ref={videoRef}
        src={creative.path}
        className="absolute inset-0 w-full h-full object-cover z-10"
        style={{
          willChange: "transform",
          transform: "translate3d(0, 0, 0)",
          backfaceVisibility: "hidden",
        }}
        muted
        loop
        playsInline
        preload="metadata"
      />

      <div className="absolute inset-0 flex flex-col justify-end p-3 bg-linear-to-t from-black/60 to-transparent z-20">
        <span className="text-[10px] font-medium text-white/90 uppercase tracking-wider">
          {creative.label}
        </span>
      </div>
    </div>
  );
}
