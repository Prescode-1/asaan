import { useEffect, useRef, useState } from "react";
import { Globe, Check, ChevronDown } from "lucide-react";
import { useLang } from "@/i18n/LangContext";
import { LANG_FULL, LANG_LABELS, type Lang } from "@/i18n/translations";

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("mousedown", onClick);
    return () => window.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Change language"
        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-border bg-card hover:bg-primary/10 transition-all duration-300 text-sm font-semibold group"
      >
        <Globe size={14} className="group-hover:rotate-30 transition-transform duration-500" />
        {!compact && <span>{LANG_LABELS[lang]}</span>}
        <ChevronDown
          size={12}
          className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-44 rounded-2xl bg-card border border-border shadow-(--shadow-card) overflow-hidden z-50 animate-fade-in">
          {(Object.keys(LANG_LABELS) as Lang[]).map((l) => (
            <button
              key={l}
              onClick={() => {
                setLang(l);
                setOpen(false);
              }}
              className={`w-full flex items-center justify-between px-4 py-2.5 text-sm hover:bg-primary/10 transition ${
                l === lang ? "font-semibold" : ""
              }`}
            >
              <span className="flex items-center gap-2">
                <span className="text-xs font-bold text-muted-foreground w-6">{LANG_LABELS[l]}</span>
                {LANG_FULL[l]}
              </span>
              {l === lang && <Check size={14} className="text-primary" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
