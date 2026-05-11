import { Link } from "@tanstack/react-router";
import { Mail, Linkedin, Instagram } from "lucide-react";
import { Logo } from "./Logo";
import { useLang } from "@/i18n/LangContext";

export function SiteFooter() {
  const { t } = useLang();

  const settings = {
    email: "kontakt@a-saan.com",
    linkedin: "https://www.linkedin.com/company/a-saan/",
    instagram: "https://www.instagram.com/asaan.co/",
  };

  return (
    <footer className="mt-24 border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">{t.footer.tagline}</p>
          <a
            href={`mailto:${settings.email}`}
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-foreground"
          >
            <Mail size={16} className="text-primary" />
            {settings.email}
          </a>
          <div className="mt-4 flex items-center gap-3">
            {settings.linkedin && (
              <a
                href={settings.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full border border-border hover:bg-card transition"
                aria-label="LinkedIn"
              >
                <Linkedin size={16} />
              </a>
            )}
            {settings.instagram && (
              <a
                href={settings.instagram}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full border border-border hover:bg-card transition"
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </a>
            )}
          </div>
        </div>

        <div>
          <h4 className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
            {t.footer.company}
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link to="/services" className="hover:text-primary transition">
                {t.nav.services}
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-primary transition">
                {t.nav.about}
              </Link>
            </li>
            <li>
              <Link to="/career" className="hover:text-primary transition">
                {t.nav.careers}
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-primary transition">
                {t.nav.contact}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
            {t.footer.legal}
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <a
                href="https://a-saan.com/contact-us-5843"
                className="hover:text-primary transition"
              >
                {t.legal.imprint_title}
              </a>
            </li>
            <li>
              <a
                href="https://a-saan.com/privacy-policy-4622"
                className="hover:text-primary transition"
              >
                {t.legal.privacy_title}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-5 md:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>
            © {new Date().getFullYear()} asaan. {t.footer.rights}
          </p>
          <p>#tothemoooonnnnn 🚀</p>
        </div>
      </div>
    </footer>
  );
}
