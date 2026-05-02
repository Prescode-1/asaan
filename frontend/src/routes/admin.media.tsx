import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Upload, Search, Trash2, Copy, Check, Image as ImageIcon, Film } from "lucide-react";
import { useMedia } from "@/admin/cms-store";

export const Route = createFileRoute("/admin/media")({
  component: MediaLibrary,
});

function MediaLibrary() {
  const { items, hydrated, add, remove } = useMedia();
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<"all" | "image" | "video">("all");
  const [copied, setCopied] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = items.filter((i) =>
    i.name.toLowerCase().includes(q.toLowerCase()) && (filter === "all" || i.type === filter)
  );

  const handleFiles = async (files: FileList | null) => {
    if (!files) return;
    for (const f of Array.from(files)) await add(f);
  };

  const copyUrl = async (url: string, id: string) => {
    try { await navigator.clipboard.writeText(url); setCopied(id); setTimeout(() => setCopied(null), 1200); } catch { /* */ }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold tracking-tight">Medienbibliothek</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Bilder & Videos hochladen — werden direkt in den Sektionen verwendbar.
          </p>
        </div>
        <button
          onClick={() => inputRef.current?.click()}
          className="h-11 px-5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold inline-flex items-center gap-2"
        >
          <Upload size={16} /> Dateien hochladen
        </button>
        <input ref={inputRef} type="file" multiple accept="image/*,video/*" className="hidden"
          onChange={(e) => { handleFiles(e.target.files); e.target.value = ""; }} />
      </div>

      <div className="rounded-2xl bg-card border border-border p-3 flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-2 flex-1 min-w-[200px]">
          <Search size={16} className="text-muted-foreground ml-2" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Medien suchen…"
            className="flex-1 h-10 bg-transparent text-base focus:outline-none" />
        </div>
        <div className="flex gap-1 p-1 rounded-lg bg-muted">
          {(["all", "image", "video"] as const).map((t) => (
            <button key={t} onClick={() => setFilter(t)}
              className={`px-3 h-8 rounded-md text-xs font-medium ${filter === t ? "bg-background shadow-sm" : "text-muted-foreground"}`}>
              {t === "all" ? "Alle" : t === "image" ? "Bilder" : "Videos"}
            </button>
          ))}
        </div>
      </div>

      {!hydrated ? (
        <p className="text-sm text-muted-foreground">Lädt…</p>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border p-12 text-center">
          <ImageIcon className="mx-auto text-muted-foreground" size={32} />
          <p className="mt-3 text-sm text-muted-foreground">Noch keine Medien — laden Sie etwas hoch.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {filtered.map((it) => (
            <div key={it.id} className="rounded-2xl bg-card border border-border overflow-hidden group">
              <div className="aspect-square bg-muted relative">
                {it.type === "image" ? (
                  <img src={it.dataUrl} alt={it.name} className="w-full h-full object-cover" loading="lazy" />
                ) : (
                  <video src={it.dataUrl} className="w-full h-full object-cover" muted playsInline />
                )}
                <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition">
                  <button onClick={() => copyUrl(it.dataUrl, it.id)} className="h-8 w-8 rounded-full bg-card/95 border border-border flex items-center justify-center hover:bg-primary" aria-label="Copy">
                    {copied === it.id ? <Check size={14} /> : <Copy size={14} />}
                  </button>
                  <button onClick={() => remove(it.id)} className="h-8 w-8 rounded-full bg-card/95 border border-border flex items-center justify-center hover:bg-destructive hover:text-destructive-foreground" aria-label="Löschen">
                    <Trash2 size={14} />
                  </button>
                </div>
                <span className="absolute bottom-2 left-2 text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-card/90 border border-border inline-flex items-center gap-1">
                  {it.type === "video" ? <><Film size={10} /> Video</> : <><ImageIcon size={10} /> Bild</>}
                </span>
              </div>
              <div className="p-3">
                <p className="text-xs font-medium truncate">{it.name}</p>
                <p className="text-[10px] text-muted-foreground">{(it.size / 1024).toFixed(1)} KB</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
