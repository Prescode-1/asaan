import { createFileRoute } from "@tanstack/react-router";
import { Save, MessageCircle } from "lucide-react";
import { useCms } from "@/admin/cms-store";

export const Route = createFileRoute("/admin/settings")({
  component: SettingsPage,
});

function SettingsPage() {
  const { state, hydrated, persist } = useCms();
  if (!hydrated) return <p className="text-sm text-muted-foreground">Lädt…</p>;
  const s = state.settings;

  const update = <K extends keyof typeof s>(k: K, v: (typeof s)[K]) =>
    persist((cur) => ({ ...cur, settings: { ...cur.settings, [k]: v } }));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold tracking-tight">Globale Einstellungen</h1>
          <p className="mt-1 text-sm text-muted-foreground">Branding, Kontaktdaten, Sprache und SEO-Standards.</p>
        </div>
        <button className="h-11 px-5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold inline-flex items-center gap-2">
          <Save size={16} /> Gespeichert
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-4 md:gap-6">
        <Card title="Site-Informationen">
          <Field label="Site-Name"><input value={s.siteName} onChange={(e) => update("siteName", e.target.value)} className="input" /></Field>
          <Field label="Kontakt-E-Mail"><input value={s.email} onChange={(e) => update("email", e.target.value)} className="input" /></Field>
          <Field label="Standardsprache">
            <select value={s.defaultLang} onChange={(e) => update("defaultLang", e.target.value as typeof s.defaultLang)} className="input">
              <option value="de">Deutsch (Standard)</option>
              <option value="en">English</option>
            </select>
          </Field>
        </Card>

        <Card title="WhatsApp & Messaging">
          <p className="text-xs text-muted-foreground -mt-2 inline-flex items-center gap-1.5">
            <MessageCircle size={12} className="text-[#25D366]" />
            Nummer für den schwebenden WhatsApp-Button und die Kontaktseite.
          </p>
          <Field label="WhatsApp-Nummer (international, ohne +)">
            <input
              value={s.whatsappNumber}
              onChange={(e) => update("whatsappNumber", e.target.value.replace(/\D/g, ""))}
              placeholder="4915123456789"
              className="input font-mono"
            />
          </Field>
          <a
            href={`https://wa.me/${s.whatsappNumber}?text=Test`}
            target="_blank"
            rel="noreferrer"
            className="text-xs text-primary underline"
          >
            Verknüpfung testen →
          </a>
        </Card>

        <Card title="Social Links">
          <Field label="LinkedIn"><input value={s.linkedin} onChange={(e) => update("linkedin", e.target.value)} className="input" /></Field>
          <Field label="Instagram"><input value={s.instagram} onChange={(e) => update("instagram", e.target.value)} className="input" /></Field>
        </Card>

        <Card title="Branding">
          <Field label="Primärfarbe">
            <div className="flex items-center gap-2">
              <input type="color" value={s.primaryColor} onChange={(e) => update("primaryColor", e.target.value)} className="h-12 w-14 rounded-xl border border-input bg-background cursor-pointer" />
              <input value={s.primaryColor} onChange={(e) => update("primaryColor", e.target.value)} className="flex-1 h-12 rounded-xl border border-input bg-background px-4 font-mono text-sm" />
            </div>
          </Field>
        </Card>
      </div>

      <style>{`.input{display:block;width:100%;height:48px;border-radius:0.75rem;border:1px solid var(--input);background:var(--background);padding:0 1rem;font-size:1rem}`}</style>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-card border border-border p-5 md:p-6 space-y-4">
      <h2 className="font-semibold">{title}</h2>
      {children}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-semibold tracking-wider uppercase text-muted-foreground mb-2">{label}</label>
      {children}
    </div>
  );
}
