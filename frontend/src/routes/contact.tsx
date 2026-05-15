import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useSpring } from "framer-motion";
import { useState, useEffect } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Mail, Linkedin, Instagram, Send, CheckCircle2, MessageCircle, Loader2 } from "lucide-react";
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

  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const settings = {
    whatsappNumber: "4367761581933",
    email: "kontakt@a-saan.com",
    linkedin: "https://www.linkedin.com/company/a-saan/",
    instagram: "https://www.instagram.com/asaan.co/",
  };

  const [isExternallyTranslated, setIsExternallyTranslated] = useState(false);

  useEffect(() => {
    const checkTranslation = () => {
      const isTranslated =
        document.documentElement.classList.contains("translated-ltr") ||
        document.documentElement.classList.contains("translated-rtl") ||
        !!document.querySelector(".goog-te-banner-frame");
      setIsExternallyTranslated(isTranslated);
    };
    checkTranslation();
    const timer = setInterval(checkTranslation, 2000);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const form = e.currentTarget;
    const data = {
      name: (form.querySelector('[name="name"]') as HTMLInputElement)?.value,
      email: (form.querySelector('[name="email"]') as HTMLInputElement)?.value,
      company: (form.querySelector('[name="company"]') as HTMLInputElement)?.value,
      message: (form.querySelector('[name="message"]') as HTMLTextAreaElement)?.value,
    };

    if (!data.name || !data.email) {
      setError(
        lang === "de" ? "Name und E-Mail sind erforderlich." : "Name and email are required.",
      );
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || "Failed to send message");
      }

      setSent(true);
    } catch (err: any) {
      console.error("Form submission error:", err);
      setError(
        lang === "de"
          ? `Fehler beim Senden: ${err.message || "Bitte versuchen Sie es später erneut."}`
          : `Error sending message: ${err.message || "Please try again later."}`,
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background relative">
      <SiteHeader />

      {/* Growth Line SVG */}
      <div className="absolute left-4 md:left-12 top-0 bottom-0 w-px hidden lg:block pointer-events-none z-10">
        <motion.div 
          className="w-full bg-primary origin-top"
          style={{ scaleY, height: "100%" }}
        />
      </div>

      <section className="mx-auto max-w-7xl px-5 md:px-8 pt-14 pb-20 grid lg:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="chip-soft">{t.contact.chip}</span>
          <h1 className="mt-5 font-display font-bold tracking-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.02]">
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
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  fill="currentColor"
                  viewBox="0 0 16 16"
                >
                  <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"/>
                </svg>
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
        </motion.div>

        <motion.form 
          initial={{ opacity: 0, x: 20, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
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
                  <input
                    name="name"
                    required
                    className="input"
                    placeholder={t.contact.p_name}
                    translate="no"
                  />
                </Field>
                <Field label={t.contact.f_email}>
                  <input
                    name="email"
                    required
                    type="email"
                    className="input"
                    placeholder={t.contact.p_email}
                    translate="no"
                  />
                </Field>
                <Field label={t.contact.f_company}>
                  <input
                    name="company"
                    required
                    className="input"
                    placeholder={t.contact.p_company}
                    translate="no"
                  />
                </Field>
                <Field label={t.contact.f_goal}>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    className="input resize-none"
                    placeholder={t.contact.p_goal}
                    translate="no"
                  />
                </Field>
                {isExternallyTranslated && lang === "de" && (
                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-600 text-xs font-medium animate-pulse">
                    ⚠️ Browser-Übersetzung erkannt. Für beste Funktionalität bitte den
                    Sprachumschalter oben nutzen.
                  </div>
                )}
                {error && <p className="text-sm text-destructive font-medium">{error}</p>}
                <button
                  type="submit"
                  disabled={loading}
                  className="cta-arrow w-fit mt-2 disabled:opacity-50"
                  translate="no"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <Loader2 size={16} className="animate-spin" /> ...
                    </span>
                  ) : (
                    <>
                      <span translate="yes">{t.contact.btn}</span>{" "}
                      <span className="arrow">
                        <Send size={14} />
                      </span>
                    </>
                  )}
                </button>
              </div>
            </>
          )}
        </motion.form>
      </section>
      <SiteFooter />
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span
        className="text-xs font-semibold tracking-[0.14em] uppercase text-muted-foreground"
        translate="no"
      >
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
