import { motion } from "framer-motion";
import { Linkedin, Instagram } from "lucide-react";
import edriss from "@/assets/team-edriss.jpeg";
import josef from "@/assets/team-josef.jpeg";
import ojo from "@/assets/team-ojo.jpeg";
import collab from "@/assets/team-collab.jpg";
import meeting from "@/assets/team-meeting.jpg";
import { useLang } from "@/i18n/LangContext";

const TEAM = [
  { name: "Edriss", role: "Architect · Performance & Strategy", img: edriss },
  { name: "Josef", role: "Architect · Sales Systems & Client Success", img: josef },
  { name: "Ojo", role: "Architect · Lead Nurturing & AI Automations", img: ojo },
];

export function TeamSection() {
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
            <div className="aspect-[4/5] overflow-hidden bg-muted">
              <img
                src={m.img}
                alt={`${m.name}, ${m.role} at asaan`}
                width={800} height={1024}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
            </div>
            <div className="p-5 md:p-6 flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg md:text-xl font-semibold">{m.name}</h3>
                <p className="mt-1 text-xs md:text-sm text-muted-foreground">{m.role}</p>
              </div>
              <div className="flex items-center gap-2">
                <a href="https://www.linkedin.com/company/a-saan/" target="_blank" rel="noreferrer"
                   className="p-2 rounded-full bg-background border border-border hover:bg-primary transition" aria-label="LinkedIn">
                  <Linkedin size={14} />
                </a>
                <a href="https://www.instagram.com/" target="_blank" rel="noreferrer"
                   className="p-2 rounded-full bg-background border border-border hover:bg-primary transition" aria-label="Instagram">
                  <Instagram size={14} />
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="mt-8 md:mt-10 grid sm:grid-cols-2 gap-5">
        <div className="aspect-[16/10] rounded-3xl overflow-hidden">
          <img src={collab} alt="asaan team collaborating in the studio"
               width={1280} height={800} loading="lazy"
               className="h-full w-full object-cover" />
        </div>
        <div className="aspect-[16/10] rounded-3xl overflow-hidden">
          <img src={meeting} alt="asaan strategy session"
               width={1280} height={800} loading="lazy"
               className="h-full w-full object-cover" />
        </div>
      </div>
    </section>
  );
}
