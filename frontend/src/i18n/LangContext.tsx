import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { TRANSLATIONS, type Lang } from "./translations";

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (typeof TRANSLATIONS)["en"];
};

const LangContext = createContext<Ctx | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("de");

  // Hydrate from localStorage on client only — keeps SSR markup deterministic.
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem("asaan-lang") as Lang | null;
      if (stored && stored in TRANSLATIONS) setLangState(stored);
    } catch {
      /* ignore */
    }
  }, []);

  // Sync internal state if browser translation (like Google Translate) changes the html lang attribute
  useEffect(() => {
    if (typeof window === "undefined") return;

    const syncWithBrowser = () => {
      const htmlLang = document.documentElement.lang.toLowerCase();
      let target: Lang | null = null;

      if (htmlLang.startsWith("en")) target = "en";
      else if (htmlLang.startsWith("de")) target = "de";

      if (target && target !== lang) {
        setLangState(target);
        try {
          window.localStorage.setItem("asaan-lang", target);
        } catch {
          /* ignore */
        }
      }
    };

    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (
          mutation.type === "attributes" &&
          (mutation.attributeName === "lang" || mutation.attributeName === "class")
        ) {
          syncWithBrowser();
          break;
        }
      }
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang", "class"],
    });

    // Run once on mount in case it's already translated
    syncWithBrowser();

    return () => observer.disconnect();
  }, [lang]);

  const setLang = (l: Lang) => {
    if (l === lang) return;
    setLangState(l);
    try {
      window.localStorage.setItem("asaan-lang", l);
      // Update html lang attribute to match our internal state
      if (document.documentElement.lang !== l) {
        document.documentElement.lang = l;
      }
    } catch {
      /* ignore */
    }
  };

  return (
    <LangContext.Provider value={{ lang, setLang, t: TRANSLATIONS[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside LangProvider");
  return ctx;
}
