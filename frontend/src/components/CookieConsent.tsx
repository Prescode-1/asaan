import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cookie, X } from "lucide-react";
import { useLang } from "@/i18n/LangContext";

const CONSENT_KEY = "asaan-cookie-consent";

export function CookieConsent() {
  const [show, setShow] = useState(false);
  const { lang } = useLang();

  useEffect(() => {
    const consent = localStorage.getItem(CONSENT_KEY);
    if (!consent) {
      const timer = setTimeout(() => setShow(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = () => {
    localStorage.setItem(CONSENT_KEY, "accepted");
    setShow(false);
  };

  const decline = () => {
    localStorage.setItem(CONSENT_KEY, "declined");
    setShow(false);
  };

  const text =
    lang === "de"
      ? {
          title: "Wir respektieren Ihre Privatsphäre",
          body: 'Wir verwenden Cookies, um Ihr Erlebnis zu verbessern. Mit "Akzeptieren" stimmen Sie der Nutzung von Cookies zu.',
          accept: "Akzeptieren",
          decline: "Ablehnen",
          link: "Datenschutz",
        }
      : {
          title: "We respect your privacy",
          body: 'We use cookies to improve your experience. By clicking "Accept", you consent to the use of cookies.',
          accept: "Accept",
          decline: "Decline",
          link: "Privacy Policy",
        };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 60 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed bottom-5 left-5 right-5 md:left-8 md:right-auto md:max-w-md z-50 rounded-2xl bg-card border border-border shadow-lg p-5 md:p-6"
        >
          <button
            onClick={decline}
            className="absolute top-3 right-3 p-1 rounded-full hover:bg-muted transition"
            aria-label="Close"
          >
            <X size={16} className="text-muted-foreground" />
          </button>

          <div className="flex items-start gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
              <Cookie size={20} className="text-primary" />
            </div>
            <div>
              <h3 className="text-sm font-semibold">{text.title}</h3>
              <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                {text.body}
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2">
            <button
              onClick={accept}
              className="flex-1 rounded-full bg-foreground text-background py-2 text-sm font-semibold hover:opacity-90 transition"
            >
              {text.accept}
            </button>
            <button
              onClick={decline}
              className="flex-1 rounded-full bg-muted text-foreground py-2 text-sm font-semibold hover:bg-muted/80 transition"
            >
              {text.decline}
            </button>
          </div>

          <a
            href="/privacy"
            className="mt-3 block text-center text-[11px] text-muted-foreground underline hover:text-foreground transition"
          >
            {text.link}
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
