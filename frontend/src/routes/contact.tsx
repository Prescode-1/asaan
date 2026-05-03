import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import {
  Mail,
  Linkedin,
  Instagram,
  Send,
  CheckCircle2,
  MessageCircle,
  Loader2,
} from "lucide-react";
import { useLang } from "@/i18n/LangContext";
import { TRANSLATIONS } from "@/i18n/translations";

import { API_BASE_URL } from "@/lib/api";

export const Route = createFileRoute("/contact")({
  head: () => {
    const lang =
      typeof window !== "undefined" && window.localStorage.getItem("asaan-lang") === "en"
        ? "en"
        : "de";
    const t = TRANSLATIONS[lang];
    return {
      meta: [
        { title: t.meta.contact_title },
        { name: "description", content: t.meta.contact_desc },
        { property: "og:title", content: t.meta.contact_title },
        { property: "og:description", content: t.meta.contact_desc },
      ],
    };
  },
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { t, lang } = useLang();
  
  const settings = {
    whatsappNumber: "4915123456789",
    email: "hello@asaan.agency",
    linkedin: "https://www.linkedin.com/company/a-saan/",
    instagram: "https://www.instagram.com/a.saan.agency"
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      company: formData.get("company"),
      message: formData.get("message"),
    };

    try {
      const res = await fetch(`${API_BASE_URL}/leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Failed to send message");

      setSent(true);
    } catch (err) {
      setError(
        lang === "de"
          ? "Fehler beim Senden. Bitte versuchen Sie es später erneut."
          : "Error sending message. Please try again later.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <section className="mx-auto max-w-7xl px-5 md:px-8 pt-14 pb-20 grid lg:grid-cols-2 gap-12">
        <div>
          <span className="chip-soft">{t.contact.chip}</span>
          <h1 className="mt-5 font-display font-bold tracking-tight text-5xl md:text-6xl leading-none">
            {t.contact.title}
          </h1>
          <p className="mt-6 text-muted-foreground text-lg leading-relaxed max-w-md">
            {t.contact.sub}
          </p>

          <div className="mt-10 space-y-4">
            <a
              href={`https://wa.me/${settings.whatsappNumber}?text=Hallo%20asaan!%20Ich%20habe%20Interesse%20an%20einem%20Beratungsgespr%C3%A4ch.`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-base group"
            >
              <span className="h-11 w-11 rounded-full bg-[#25D366] text-white flex items-center justify-center group-hover:scale-105 transition">
                <MessageCircle size={18} />
              </span>
              <span>
                <span className="block font-semibold">
                  WhatsApp · +{settings.whatsappNumber.replace(/^(\d{2})(\d+)/, "$1 $2")}
                </span>
                <span className="block text-xs text-muted-foreground">{t.contact.wa_fast}</span>
              </span>
            </a>
            <a href={`mailto:${settings.email}`} className="flex items-center gap-3 text-base">
              <span className="h-11 w-11 rounded-full bg-primary flex items-center justify-center">
                <Mail size={16} />
              </span>
              {settings.email}
            </a>
            {settings.linkedin && (
              <a
                href={settings.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-base"
              >
                <span className="h-11 w-11 rounded-full bg-primary flex items-center justify-center">
                  <Linkedin size={16} />
                </span>
                {settings.linkedin
                  .replace("https://www.", "")
                  .replace("https://", "")
                  .replace(/\/$/, "")}
              </a>
            )}
            {settings.instagram && (
              <a
                href={settings.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-base group"
              >
                <span
                  className="h-11 w-11 rounded-full flex items-center justify-center group-hover:scale-105 transition"
                  style={{
                    background:
                      "linear-gradient(135deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)",
                  }}
                >
                  <Instagram size={16} className="text-white" />
                </span>
                <span>
                  <span className="block font-semibold">
                    Instagram · @{settings.instagram.split("/").filter(Boolean).pop()}
                  </span>
                  <span className="block text-xs text-muted-foreground">{t.contact.ig_follow}</span>
                </span>
              </a>
            )}
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl bg-card border border-border p-8 md:p-10"
        >
          {sent ? (
            <div className="text-center py-10">
              <div className="mx-auto h-14 w-14 rounded-full bg-primary flex items-center justify-center">
                <CheckCircle2 size={26} />
              </div>
              <h3 className="mt-5 text-2xl font-bold">{t.contact.form_success}</h3>
              <p className="mt-3 text-muted-foreground">{t.contact.form_success_sub}</p>
            </div>
          ) : (
            <>
              <h2 className="text-2xl font-bold">{t.contact.form_title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{t.contact.form_req}</p>
              <div className="mt-6 grid gap-4">
                <Field label={t.contact.f_name}>
                  <input name="name" required className="input" placeholder={t.contact.p_name} />
                </Field>
                <Field label={t.contact.f_email}>
                  <input
                    name="email"
                    required
                    type="email"
                    className="input"
                    placeholder={t.contact.p_email}
                  />
                </Field>
                <Field label={t.contact.f_company}>
                  <input
                    name="company"
                    required
                    className="input"
                    placeholder={t.contact.p_company}
                  />
                </Field>
                <Field label={t.contact.f_goal}>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    className="input resize-none"
                    placeholder={t.contact.p_goal}
                  />
                </Field>
                {error && <p className="text-sm text-destructive font-medium">{error}</p>}
                <button
                  type="submit"
                  disabled={loading}
                  className="cta-arrow w-fit mt-2 disabled:opacity-50"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <Loader2 size={16} className="animate-spin" /> ...
                    </span>
                  ) : (
                    <>
                      {t.contact.btn}{" "}
                      <span className="arrow">
                        <Send size={14} />
                      </span>
                    </>
                  )}
                </button>
              </div>
            </>
          )}
        </form>
      </section>
      <SiteFooter />
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold tracking-[0.14em] uppercase text-muted-foreground">
        {label}
      </span>
      <div className="mt-2">{children}</div>
      <style>{`
        .input { width:100%; padding: 0.85rem 1rem; border-radius: 1rem;
          background: var(--color-background); border:1px solid var(--color-border);
          font-size: 0.95rem; outline: none; transition: border-color .2s, box-shadow .2s; }
        .input:focus { border-color: var(--color-primary); box-shadow: 0 0 0 4px oklch(0.83 0.16 85 / 0.18); }
      `}</style>
    </label>
  );
}
