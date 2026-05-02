import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef } from "react";
import {
  Eye, Save, ToggleLeft, ToggleRight, ChevronRight, History,
  Plus, Trash2, Upload, X, RotateCcw,
} from "lucide-react";
import { useCms, useMedia, type Field, type Section } from "@/admin/cms-store";

export const Route = createFileRoute("/admin/pages")({
  component: PagesEditor,
});

function PagesEditor() {
  const { state, hydrated, persist, reset } = useCms();
  const { add: addMedia } = useMedia();
  const [activeSlug, setActiveSlug] = useState("/");
  const [editingId, setEditingId] = useState<string>("hero");
  const [savedFlash, setSavedFlash] = useState(false);

  if (!hydrated) {
    return <div className="text-sm text-muted-foreground">Inhalte werden geladen…</div>;
  }

  const page = state.pages.find((p) => p.slug === activeSlug) ?? state.pages[0];
  const section = page.sections.find((s) => s.id === editingId) ?? page.sections[0];

  const flash = () => {
    setSavedFlash(true);
    setTimeout(() => setSavedFlash(false), 1200);
  };

  const updateSection = (mutator: (s: Section) => Section) => {
    persist((cur) => ({
      ...cur,
      pages: cur.pages.map((p) =>
        p.slug !== page.slug ? p : { ...p, sections: p.sections.map((s) => s.id !== section.id ? s : mutator(s)) }
      ),
    }));
    flash();
  };

  const updatePage = (mutator: (p: typeof page) => typeof page) => {
    persist((cur) => ({ ...cur, pages: cur.pages.map((p) => p.slug !== page.slug ? p : mutator(p)) }));
    flash();
  };

  const updateField = (fid: string, value: string) =>
    updateSection((s) => ({ ...s, fields: s.fields.map((f) => f.id === fid ? { ...f, value } : f) }));

  const toggleSection = (sid: string) =>
    updatePage((p) => ({ ...p, sections: p.sections.map((s) => s.id === sid ? { ...s, enabled: !s.enabled } : s) }));

  const addListItem = () =>
    updateSection((s) => {
      if (!s.list) return s;
      const blank: Record<string, string> = {};
      s.list.itemFields.forEach((f) => { blank[f.id] = ""; });
      return { ...s, list: { ...s.list, items: [...s.list.items, { id: crypto.randomUUID(), fields: blank }] } };
    });

  const removeListItem = (iid: string) =>
    updateSection((s) => s.list ? { ...s, list: { ...s.list, items: s.list.items.filter((i) => i.id !== iid) } } : s);

  const updateListField = (iid: string, fid: string, value: string) =>
    updateSection((s) => s.list ? {
      ...s,
      list: { ...s.list, items: s.list.items.map((i) => i.id === iid ? { ...i, fields: { ...i.fields, [fid]: value } } : i) },
    } : s);

  const addSection = () => {
    const id = `custom-${Date.now()}`;
    updatePage((p) => ({
      ...p,
      sections: [...p.sections, {
        id, name: "Neue Sektion", enabled: true,
        fields: [{ id: "title", label: "Titel", type: "text", value: "" }, { id: "body", label: "Text", type: "textarea", value: "" }],
      }],
    }));
    setEditingId(id);
  };

  const removeSection = (sid: string) => {
    if (!confirm("Diese Sektion wirklich löschen?")) return;
    updatePage((p) => ({ ...p, sections: p.sections.filter((s) => s.id !== sid) }));
    if (editingId === sid && page.sections[0]) setEditingId(page.sections[0].id);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold tracking-tight">Seiten & Sektionen</h1>
          <p className="mt-1 text-sm text-muted-foreground">Texte bearbeiten, Bilder/Videos hochladen, Listen verwalten — Änderungen werden sofort gespeichert.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {savedFlash && <span className="self-center text-xs text-emerald-600 font-medium">✓ gespeichert</span>}
          <button onClick={() => { if (confirm("Alle Inhalte zurücksetzen?")) reset(); }} className="h-10 px-3 rounded-xl border border-border bg-background text-sm font-medium hover:bg-muted inline-flex items-center gap-2">
            <RotateCcw size={14} /> Zurücksetzen
          </button>
          <button className="h-10 px-4 rounded-xl border border-border bg-background text-sm font-medium hover:bg-muted inline-flex items-center gap-2">
            <History size={16} /> Versionen
          </button>
          <a href={page.slug} target="_blank" rel="noreferrer" className="h-10 px-4 rounded-xl border border-border bg-background text-sm font-medium hover:bg-muted inline-flex items-center gap-2">
            <Eye size={16} /> Vorschau
          </a>
          <button className="h-10 px-4 rounded-xl bg-primary text-primary-foreground text-sm font-semibold inline-flex items-center gap-2">
            <Save size={16} /> Veröffentlichen
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-4 md:gap-6">
        {/* Page list */}
        <div className="lg:col-span-3 rounded-2xl bg-card border border-border p-3">
          <p className="px-2 py-2 text-[10px] tracking-wider uppercase text-muted-foreground">Seiten</p>
          <ul className="space-y-1">
            {state.pages.map((p) => (
              <li key={p.slug}>
                <button
                  onClick={() => { setActiveSlug(p.slug); setEditingId(p.sections[0]?.id ?? ""); }}
                  className={`w-full flex items-center justify-between px-3 h-11 rounded-xl text-sm font-medium transition ${
                    activeSlug === p.slug ? "bg-primary text-primary-foreground" : "hover:bg-muted"
                  }`}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <span className="truncate">{p.title}</span>
                    <span className="font-mono text-[10px] opacity-70 shrink-0">{p.slug}</span>
                  </span>
                  <ChevronRight size={14} />
                </button>
              </li>
            ))}
          </ul>

          {/* SEO for current page */}
          <div className="mt-4 border-t border-border pt-3 px-1 space-y-3">
            <p className="text-[10px] tracking-wider uppercase text-muted-foreground">SEO · {page.title}</p>
            <input
              value={page.seoTitle}
              onChange={(e) => updatePage((p) => ({ ...p, seoTitle: e.target.value }))}
              placeholder="Meta title"
              className="w-full h-10 rounded-lg border border-input bg-background px-3 text-sm"
            />
            <textarea
              value={page.seoDescription}
              onChange={(e) => updatePage((p) => ({ ...p, seoDescription: e.target.value }))}
              placeholder="Meta description"
              rows={3}
              className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
            />
          </div>
        </div>

        {/* Sections */}
        <div className="lg:col-span-3 rounded-2xl bg-card border border-border p-3">
          <p className="px-2 py-2 text-[10px] tracking-wider uppercase text-muted-foreground">{page.title} · Sektionen</p>
          <ul className="space-y-1">
            {page.sections.map((s) => (
              <li
                key={s.id}
                className={`flex items-center gap-1 px-2 h-12 rounded-xl border transition ${
                  editingId === s.id ? "border-primary bg-primary/5" : "border-transparent hover:bg-muted"
                }`}
              >
                <button onClick={() => setEditingId(s.id)} className="flex-1 text-left min-w-0">
                  <p className="text-sm font-medium leading-tight truncate">{s.name}</p>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
                    {s.fields.length} Felder{s.list ? ` · ${s.list.items.length} Einträge` : ""}
                  </p>
                </button>
                <button onClick={() => toggleSection(s.id)} aria-label="Toggle">
                  {s.enabled
                    ? <ToggleRight size={24} className="text-primary" />
                    : <ToggleLeft size={24} className="text-muted-foreground" />}
                </button>
                <button onClick={() => removeSection(s.id)} className="p-1 text-muted-foreground hover:text-destructive" aria-label="Löschen">
                  <Trash2 size={14} />
                </button>
              </li>
            ))}
          </ul>
          <button onClick={addSection} className="mt-2 w-full h-10 rounded-xl border border-dashed border-border text-sm text-muted-foreground hover:bg-muted inline-flex items-center justify-center gap-2">
            <Plus size={14} /> Sektion hinzufügen
          </button>
        </div>

        {/* Editor */}
        <div className="lg:col-span-6 rounded-2xl bg-card border border-border p-5 md:p-6 space-y-6">
          <div>
            <p className="text-[10px] tracking-wider uppercase text-muted-foreground">Bearbeiten</p>
            <input
              value={section.name}
              onChange={(e) => updateSection((s) => ({ ...s, name: e.target.value }))}
              className="mt-1 w-full text-lg font-semibold bg-transparent border-b border-transparent hover:border-border focus:border-primary outline-none px-0 py-1"
            />
          </div>

          {/* Fields */}
          <div className="space-y-4">
            {section.fields.map((f) => (
              <FieldEditor key={f.id} field={f} onChange={(v) => updateField(f.id, v)} addMedia={addMedia} />
            ))}
          </div>

          {/* List */}
          {section.list && (
            <div className="border-t border-border pt-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                  {section.list.label} · {section.list.items.length}
                </p>
                <button onClick={addListItem} className="h-9 px-3 rounded-lg bg-primary text-primary-foreground text-xs font-semibold inline-flex items-center gap-1.5">
                  <Plus size={14} /> Eintrag
                </button>
              </div>

              <div className="space-y-3">
                {section.list.items.map((item, idx) => (
                  <div key={item.id} className="rounded-xl border border-border p-4 bg-background/50">
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-xs font-semibold text-muted-foreground">#{idx + 1}</p>
                      <button onClick={() => removeListItem(item.id)} className="text-muted-foreground hover:text-destructive p-1" aria-label="Löschen">
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {section.list!.itemFields.map((fdef) => (
                        <FieldEditor
                          key={fdef.id}
                          field={{ id: fdef.id, label: fdef.label, type: fdef.type, value: item.fields[fdef.id] ?? "" }}
                          onChange={(v) => updateListField(item.id, fdef.id, v)}
                          addMedia={addMedia}
                          compact
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FieldEditor({
  field, onChange, addMedia, compact = false,
}: {
  field: Field;
  onChange: (v: string) => void;
  addMedia: (f: File) => Promise<{ dataUrl: string }>;
  compact?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const isMedia = field.type === "image" || field.type === "video";

  const onFile = async (f: File) => {
    const m = await addMedia(f);
    onChange(m.dataUrl);
  };

  return (
    <div className={compact ? "" : ""}>
      <label className="block text-[11px] font-semibold tracking-wider uppercase text-muted-foreground mb-1.5">
        {field.label}
      </label>

      {field.type === "textarea" && (
        <textarea
          value={field.value}
          onChange={(e) => onChange(e.target.value)}
          rows={compact ? 2 : 4}
          className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm"
        />
      )}

      {(field.type === "text" || field.type === "url" || field.type === "color") && (
        <input
          type={field.type === "color" ? "color" : "text"}
          value={field.value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full ${field.type === "color" ? "h-10 p-1" : "h-10 px-3"} rounded-xl border border-input bg-background text-sm`}
        />
      )}

      {isMedia && (
        <div>
          {field.value ? (
            <div className="relative rounded-xl overflow-hidden border border-border bg-muted">
              {field.type === "image" ? (
                <img src={field.value} alt="" className="w-full max-h-40 object-cover" />
              ) : (
                <video src={field.value} className="w-full max-h-40 object-cover" muted playsInline />
              )}
              <button
                onClick={() => onChange("")}
                className="absolute top-1.5 right-1.5 h-7 w-7 rounded-full bg-background/90 border border-border flex items-center justify-center hover:bg-destructive hover:text-destructive-foreground"
                aria-label="Entfernen"
              >
                <X size={14} />
              </button>
            </div>
          ) : (
            <button
              onClick={() => inputRef.current?.click()}
              className="w-full h-20 rounded-xl border border-dashed border-border text-xs text-muted-foreground hover:bg-muted inline-flex items-center justify-center gap-2"
            >
              <Upload size={14} /> {field.type === "image" ? "Bild hochladen" : "Video hochladen"}
            </button>
          )}
          <input
            ref={inputRef}
            type="file"
            accept={field.type === "image" ? "image/*" : "video/*"}
            className="hidden"
            onChange={(e) => { const f = e.target.files?.[0]; if (f) onFile(f); e.target.value = ""; }}
          />
          <input
            value={field.value.startsWith("data:") ? "" : field.value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="…oder URL einfügen"
            className="mt-2 w-full h-9 rounded-lg border border-input bg-background px-3 text-xs"
          />
        </div>
      )}
    </div>
  );
}
