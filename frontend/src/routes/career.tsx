import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Mail, Sparkles } from "lucide-react";
import { useLang } from "@/i18n/LangContext";
import { TRANSLATIONS } from "@/i18n/translations";

export const Route = createFileRoute("/career")({
  head: () => {
    const lang =
      typeof window !== "undefined" && window.localStorage.getItem("asaan-lang") === "en"
        ? "en"
        : "de";
    const t = TRANSLATIONS[lang];
    return {
      meta: [
        { title: t.meta.career_title },
        { name: "description", content: t.meta.career_desc },
        { property: "og:title", content: t.meta.career_title },
        { property: "og:description", content: t.meta.career_desc },
      ],
    };
  },
  component: CareerPage,
});

function CareerPage() {
  const { t } = useLang();

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <section className="mx-auto max-w-5xl px-5 md:px-8 pt-14 pb-20">
        <span className="chip-soft">{t.career.chip}</span>
        <h1 className="mt-5 font-display font-bold tracking-tight text-5xl md:text-6xl leading-none">
          {t.career.title}
        </h1>
        <p className="mt-6 max-w-2xl text-muted-foreground text-lg leading-relaxed">
          {t.career.sub}
        </p>

        <div className="mt-12 rounded-3xl bg-card border border-border p-10 text-center">
          <div className="mx-auto h-14 w-14 rounded-full bg-primary flex items-center justify-center">
            <Sparkles size={22} />
          </div>
          <h2 className="mt-5 text-2xl md:text-3xl font-bold">{t.career.no_roles}</h2>
          <p className="mt-4 text-muted-foreground">{t.career.no_roles_sub}</p>
          <a href={`mailto:${t.career.email}`} className="cta-arrow mt-8">
            {t.career.cta_email}{" "}
            <span className="arrow">
              <Mail size={14} />
            </span>
          </a>
          <p className="mt-4 text-xs text-muted-foreground">
            {t.career.or}
            <Link to="/contact" className="story-link">
              {t.career.contact}
            </Link>.
          </p>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
