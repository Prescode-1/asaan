import { motion } from "framer-motion";
import { Search, Megaphone, Bot, Workflow } from "lucide-react";
import { useLang } from "@/i18n/LangContext";

export function ServiceGrid() {
  const { t } = useLang();
  const ICONS = [Search, Megaphone, Bot, Workflow];

  return (
    <section className="mx-auto max-w-7xl px-5 md:px-8 py-16 md:py-20">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-12">
        <div className="max-w-xl">
          <span className="chip-soft">{t.services.chip}</span>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.05] tracking-tight">
            {t.services.title}
          </h2>
        </div>
        <p className="max-w-md text-muted-foreground">{t.services.sub}</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {t.services.items.map((s, i) => {
          const Icon = ICONS[i] ?? Search;
          return (
            <motion.div
              key={s.t}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group rounded-3xl bg-card border border-border p-6 hover:shadow-[var(--shadow-card)] transition-all hover:-translate-y-1"
            >
              <div className="h-12 w-12 rounded-2xl bg-primary flex items-center justify-center shadow-[var(--shadow-glow)]">
                <Icon size={20} className="text-foreground" />
              </div>
              <h3 className="mt-5 text-lg font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.d}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
