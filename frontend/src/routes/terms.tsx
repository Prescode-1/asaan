import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useLang } from "@/i18n/LangContext";
import { TRANSLATIONS } from "@/i18n/translations";

export const Route = createFileRoute("/terms")({
  head: () => {
    const lang =
      typeof window !== "undefined" && window.localStorage.getItem("asaan-lang") === "en"
        ? "en"
        : "de";
    const t = TRANSLATIONS[lang];
    return {
      meta: [
        { title: t.meta.terms_title },
        { name: "description", content: t.meta.terms_desc },
        { property: "og:title", content: t.meta.terms_title },
        { property: "og:description", content: t.meta.terms_desc },
      ],
    };
  },
  component: TermsPage,
});

function TermsPage() {
  const { t } = useLang();

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <section className="mx-auto max-w-3xl px-5 md:px-8 pt-14 pb-20">
        <span className="chip-soft">{t.legal.chip}</span>
        <h1 className="mt-5 font-display font-bold tracking-tight text-4xl md:text-5xl leading-none">
          {t.legal.terms_title}
        </h1>
        <div className="mt-8 space-y-6 text-foreground/90 leading-relaxed">
          {t.legal.terms_intro && <p className="text-muted-foreground">{t.legal.terms_intro}</p>}
          {t.legal.terms_items.map(({ h, p }) => (
            <div key={h}>
              <h2 className="text-lg font-semibold">{h}</h2>
              <p className="mt-2 text-muted-foreground">{p}</p>
            </div>
          ))}
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
