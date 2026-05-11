import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useLang } from "@/i18n/LangContext";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { location } = useRouterState();
  const { t } = useLang();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const NAV = [
    { to: "/", label: t.nav.home },
    { to: "/services", label: t.nav.services },
    { to: "/about", label: t.nav.about },
    { to: "/career", label: t.nav.careers },
    { to: "/contact", label: t.nav.contact },
  ] as const;

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-background/80 border-b border-border transition-all duration-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-5 md:px-8 h-[60px] md:h-[70px] flex items-center justify-between gap-3">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <Logo />
          </Link>

          <nav className="hidden lg:flex items-center gap-8 xl:gap-9">
            {NAV.map((item) => {
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`text-sm font-medium tracking-wide story-link ${
                    active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <div className="hidden lg:block">
              <Link to="/contact" className="cta-arrow">
                {t.nav.cta}
                <span className="arrow">
                  <ArrowUpRight size={16} />
                </span>
              </Link>
            </div>
            <button
              className="lg:hidden p-2 rounded-full bg-card border border-border"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {open && (
          <div className="lg:hidden border-t border-border bg-background/95 backdrop-blur animate-fade-in">
            <div className="px-5 py-4 flex flex-col gap-1">
              {NAV.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="py-3 text-base font-medium text-foreground border-b border-border/60 last:border-0"
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-4 pb-2">
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="cta-arrow w-full justify-center"
                >
                  {t.nav.cta}
                  <span className="arrow">
                    <ArrowUpRight size={16} />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>
      {/* Spacer to push content below the fixed navbar */}
      <div className="h-[60px] md:h-[70px]" />
    </>
  );
}
