import { motion } from "framer-motion";
import { useLang } from "@/i18n/LangContext";

type Client = {
  company: string;
  initials: string;
  creatives: { label: string; tone: "warm" | "cool" | "bold" }[];
};

const CLIENTS: Client[] = [
  {
    company: "Klein Logistik",
    initials: "KL",
    creatives: [
      { label: "Reel · 0:24", tone: "warm" },
      { label: "Reel · 0:18", tone: "cool" },
    ],
  },
  {
    company: "BauTech GmbH",
    initials: "BT",
    creatives: [
      { label: "Story · 0:15", tone: "bold" },
      { label: "Reel · 0:30", tone: "warm" },
    ],
  },
  {
    company: "Studio Fenix",
    initials: "SF",
    creatives: [
      { label: "Reel · 0:22", tone: "cool" },
      { label: "Story · 0:12", tone: "bold" },
    ],
  },
  {
    company: "Sparhaus Berlin",
    initials: "SB",
    creatives: [
      { label: "Reel · 0:28", tone: "warm" },
      { label: "Story · 0:20", tone: "cool" },
    ],
  },
  {
    company: "NordCare",
    initials: "NC",
    creatives: [
      { label: "Reel · 0:19", tone: "bold" },
      { label: "Story · 0:14", tone: "warm" },
    ],
  },
  {
    company: "Mertens & Co.",
    initials: "MC",
    creatives: [
      { label: "Reel · 0:26", tone: "cool" },
      { label: "Story · 0:16", tone: "bold" },
    ],
  },
];

const toneClass: Record<Client["creatives"][number]["tone"], string> = {
  warm: "from-primary-soft to-primary/40",
  cool: "from-accent to-secondary",
  bold: "from-foreground/90 to-foreground text-background",
};

export function SocialProof() {
  const { lang } = useLang();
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
    <section className="surface-soft py-20 overflow-hidden">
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
        <div className="flex gap-5 px-5 md:px-8 marquee-container">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex gap-5 min-w-full"
          >
            {[...CLIENTS, ...CLIENTS].map((c, idx) => (
              <article
                key={`${c.company}-${idx}`}
                className="w-[320px] shrink-0 rounded-3xl bg-card border border-border p-6 hover:shadow-(--shadow-card) transition"
              >
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-2xl bg-foreground text-background flex items-center justify-center font-display font-bold text-base">
                    {c.initials}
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
                    <div
                      key={k}
                      className={`aspect-9/12 rounded-xl bg-linear-to-br ${toneClass[cv.tone]} border border-border flex items-end p-3 text-[11px] font-medium`}
                    >
                      {cv.label}
                    </div>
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
    </section>
  );
}
