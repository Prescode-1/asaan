import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useSpring } from "framer-motion";
import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Mail, Linkedin, Instagram, Loader2 } from "lucide-react";
import { useLang } from "@/i18n/LangContext";
import { TRANSLATIONS } from "@/i18n/translations";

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
  const [iframeLoading, setIframeLoading] = useState(true);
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

      <section className="mx-auto max-w-7xl px-5 md:px-8 pt-14 pb-20 grid lg:grid-cols-2 gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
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

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="rounded-3xl bg-card border border-border p-3 md:p-4 shadow-soft relative overflow-hidden flex flex-col justify-between border-premium hover-glow"
          style={{ minHeight: "800px" }}
        >
          {iframeLoading && (
            <div className="absolute inset-0 bg-card/90 backdrop-blur-xs flex flex-col items-center justify-center z-20">
              <Loader2 className="h-10 w-10 text-primary animate-spin" />
              <p className="mt-4 text-sm font-semibold text-muted-foreground animate-pulse">
                {lang === "de" ? "Kalender wird geladen..." : "Loading calendar..."}
              </p>
            </div>
          )}
          <iframe
            src="https://api.leadconnectorhq.com/widget/booking/mVIRO4gjYj997dqXsIGt"
            style={{ width: "100%", height: "800px", border: "none" }}
            scrolling="yes"
            id="ghl-booking-iframe"
            onLoad={() => setIframeLoading(false)}
            title="GHL Booking Calendar"
          />
        </motion.div>
      </section>
      <SiteFooter />
    </div>
  );
}
