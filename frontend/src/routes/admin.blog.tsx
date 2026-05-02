import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Search, Edit3, Trash2 } from "lucide-react";

export const Route = createFileRoute("/admin/blog")({
  component: BlogAdmin,
});

const POSTS = [
  { title: "Pay-per-Appointment 101: how the model works", status: "Published", cat: "Strategy", date: "Apr 24, 2026", views: 1240 },
  { title: "Why Google Ads still wins B2B in 2026", status: "Published", cat: "Google Ads", date: "Apr 12, 2026", views: 2100 },
  { title: "AI lead nurturing without losing your tone of voice", status: "Draft",     cat: "AI", date: "Apr 02, 2026", views: 0 },
  { title: "From CPL to CPM: the only metric that matters", status: "Published", cat: "Strategy", date: "Mar 22, 2026", views: 980 },
  { title: "Building a second sales channel — case study Klein Logistik", status: "Scheduled", cat: "Case study", date: "May 04, 2026", views: 0 },
];

function BlogAdmin() {
  const [q, setQ] = useState("");
  const filtered = POSTS.filter((p) => p.title.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold tracking-tight">Blog</h1>
          <p className="mt-1 text-sm text-muted-foreground">Manage posts, categories and tags.</p>
        </div>
        <button className="h-11 px-5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold inline-flex items-center gap-2">
          <Plus size={16} /> New post
        </button>
      </div>

      <div className="rounded-2xl bg-card border border-border overflow-hidden">
        <div className="p-3 border-b border-border flex items-center gap-2">
          <Search size={16} className="text-muted-foreground ml-2" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search posts…"
            className="flex-1 h-10 bg-transparent text-base focus:outline-none"
          />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[640px]">
            <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="text-left p-3 md:p-4">Title</th>
                <th className="text-left p-3 md:p-4">Category</th>
                <th className="text-left p-3 md:p-4">Status</th>
                <th className="text-left p-3 md:p-4">Date</th>
                <th className="text-left p-3 md:p-4">Views</th>
                <th className="p-3 md:p-4" />
              </tr>
            </thead>
            <tbody>
              {filtered.map((p, i) => (
                <tr key={i} className="border-t border-border">
                  <td className="p-3 md:p-4 font-medium">{p.title}</td>
                  <td className="p-3 md:p-4 text-muted-foreground">{p.cat}</td>
                  <td className="p-3 md:p-4">
                    <span className={`inline-flex h-7 px-2.5 items-center rounded-full text-xs font-medium ${
                      p.status === "Published" ? "bg-emerald-100 text-emerald-700"
                      : p.status === "Draft" ? "bg-muted text-muted-foreground"
                      : "bg-primary/20 text-foreground"
                    }`}>{p.status}</span>
                  </td>
                  <td className="p-3 md:p-4 text-muted-foreground">{p.date}</td>
                  <td className="p-3 md:p-4">{p.views.toLocaleString()}</td>
                  <td className="p-3 md:p-4 text-right whitespace-nowrap">
                    <button className="h-9 w-9 inline-flex items-center justify-center rounded-lg hover:bg-muted"><Edit3 size={14} /></button>
                    <button className="h-9 w-9 inline-flex items-center justify-center rounded-lg hover:bg-muted"><Trash2 size={14} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
