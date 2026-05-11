import { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { useLang } from "@/i18n/LangContext";

export function WhatsAppFloat() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);

  const number = "4367761581933"; // Default stable number
  const { greeting, heading, sub, cta } = t.whatsapp;

  const link = `https://wa.me/${number}?text=${encodeURIComponent(greeting)}`;

  return (
    <>
      {open && (
        <div className="fixed bottom-24 right-4 md:right-6 z-50 w-[min(92vw,320px)] rounded-2xl bg-card border border-border shadow-[0_20px_60px_-15px_rgba(0,0,0,0.25)] overflow-hidden animate-in fade-in slide-in-from-bottom-2">
          <div className="bg-[#25D366] text-white px-4 py-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center">
              <MessageCircle size={18} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold leading-tight">{heading}</p>
              <p className="text-xs opacity-90">asaan · WhatsApp</p>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="p-1 hover:bg-white/10 rounded"
            >
              <X size={16} />
            </button>
          </div>
          <div className="p-4">
            <p className="text-sm text-muted-foreground">{sub}</p>
            <div className="mt-3 rounded-xl bg-muted px-3 py-2 text-sm leading-snug">{greeting}</div>
            <a
              href={link}
              target="_blank"
              rel="noreferrer"
              className="mt-3 w-full inline-flex items-center justify-center gap-2 h-11 rounded-xl bg-[#25D366] text-white font-semibold text-sm hover:opacity-90 transition"
            >
              <MessageCircle size={16} /> {cta}
            </a>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="WhatsApp"
        className="fixed bottom-5 right-4 md:right-6 z-50 h-14 w-14 rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-5px_rgba(37,211,102,0.6)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 group"
      >
        <div className="animate-ping-soft" />
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          className="h-7 w-7 relative z-10 transition-transform group-hover:rotate-12"
          aria-hidden
        >
          <path d="M19.11 17.27c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.09 3.19 5.07 4.47.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.69.25-1.28.17-1.41-.07-.13-.27-.2-.57-.35z" />
          <path d="M26.45 5.55C23.69 2.79 20.04 1.27 16.13 1.27 8.06 1.27 1.5 7.83 1.5 15.9c0 2.58.67 5.1 1.95 7.32L1.4 30.73l7.7-2.02a14.55 14.55 0 0 0 7.02 1.79h.01c8.07 0 14.63-6.56 14.63-14.63 0-3.91-1.52-7.59-4.31-10.32zm-10.32 22.5h-.01a12.12 12.12 0 0 1-6.18-1.69l-.44-.26-4.57 1.2 1.22-4.46-.29-.46a12.16 12.16 0 0 1-1.86-6.48c0-6.71 5.46-12.17 12.18-12.17 3.25 0 6.31 1.27 8.6 3.57a12.08 12.08 0 0 1 3.56 8.61c0 6.71-5.46 12.16-12.21 12.16z" />
        </svg>
      </button>
    </>
  );
}
