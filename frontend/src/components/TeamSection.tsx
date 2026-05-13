import { motion } from "framer-motion";
import { Linkedin, Instagram } from "lucide-react";
import edriss from "@/assets/team-edriss.webp";
import josef from "@/assets/team-josef.webp";
import ojo from "@/assets/team-ojo.webp";
import collab from "@/assets/team-collab.webp";
import meeting from "@/assets/team-meeting.webp";
import { useLang } from "@/i18n/LangContext";

const TEAM = [
  {
    name: "Edriss",
    role: "CEO & Founder - Performance & Growth",
    img: edriss,
    linkedin: "https://linkedin.com/in/edriss-akbari",
    instagram: "https://www.instagram.com/edi.akba",
  },
  {
    name: "Josef",
    role: "Co - Founder - Sales Systems & Client Success",
    img: josef,
    linkedin: "https://linkedin.com/in/josef-alihossein",
    instagram: "https://www.instagram.com/yusefa20_",
  },
  {
    name: "Ojo",
    role: "Web Design & Development",
    img: ojo,
    linkedin: "https://linkedin.com/in/precious-ukwedeh-a5903a353",
    instagram: "https://www.instagram.com/pres.code",
  },
];

export function TeamSection({ hideBottomImages = false }: { hideBottomImages?: boolean } = {}) {
  const { t } = useLang();
  return (
    <section className="mx-auto max-w-7xl px-5 md:px-8 py-16 md:py-20">
      <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-10 md:mb-12">
        <div className="lg:col-span-7">
          <span className="chip-soft">{t.team.chip}</span>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.05] tracking-tight">
            {t.team.title}
          </h2>
        </div>
        <p className="lg:col-span-5 text-muted-foreground">{t.team.sub}</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {TEAM.map((m, i) => (
          <motion.article
            key={m.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group rounded-3xl bg-card border border-border overflow-hidden"
          >
            <div className="aspect-4/5 overflow-hidden bg-muted">
              <img
                src={m.img}
                alt={`${m.name}, ${m.role} at asaan`}
                width={800}
                height={1024}
                loading="lazy"
                className={`h-full w-full transition-transform duration-700 group-hover:scale-[1.02] ${
                  m.name === "Edriss"
                    ? "object-bottom scale-[0.92] object-contain"
                    : "object-cover"
                }`}
              />
            </div>
            <div className="p-5 md:p-6 flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg md:text-xl font-semibold">{m.name}</h3>
                <p className="mt-1 text-xs md:text-sm text-muted-foreground">{m.role}</p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={m.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-full bg-background border border-border hover:bg-primary transition shadow-xs hover:shadow-md"
                  aria-label={`${m.name} LinkedIn`}
                >
                  <Linkedin size={14} />
                </a>
                <a
                  href={m.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-full bg-background border border-border hover:bg-primary transition shadow-xs hover:shadow-md"
                  aria-label={`${m.name} Instagram`}
                >
                  <Instagram size={14} />
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {!hideBottomImages && (
        <div className="mt-8 md:mt-10 grid sm:grid-cols-2 gap-5">
          <div className="aspect-16/10 rounded-3xl overflow-hidden image-blend-container image-grain border border-border border-premium">
            <img
              src={collab}
              alt="asaan team collaborating in the studio"
              width={1280}
              height={800}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.05]"
            />
          </div>
          <div className="aspect-16/10 rounded-3xl overflow-hidden image-blend-container image-grain border border-border border-premium">
            <img
              src={meeting}
              alt="asaan strategy session"
              width={1280}
              height={800}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.05]"
            />
          </div>
        </div>
      )}
    </section>
  );
}
