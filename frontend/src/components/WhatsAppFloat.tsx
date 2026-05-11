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
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                fill="currentColor"
                viewBox="0 0 16 16"
              >
                <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"/>
              </svg>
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
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                viewBox="0 0 16 16"
              >
                <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"/>
              </svg>
              {cta}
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
