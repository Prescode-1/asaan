import { createFileRoute } from "@tanstack/react-router";
import { TrendingUp, Users, MousePointerClick, Calendar, FileText, Newspaper, Image as ImageIcon, Activity } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from "recharts";

export const Route = createFileRoute("/admin/")({
  component: AdminDashboard,
});

const KPIS = [
  { label: "Page views (7d)", value: "12,438", delta: "+18%", icon: TrendingUp },
  { label: "Unique visitors", value: "4,902", delta: "+11%", icon: Users },
  { label: "Form submissions", value: "187", delta: "+24%", icon: MousePointerClick },
  { label: "Booked meetings", value: "62", delta: "+38%", icon: Calendar },
];

const CHART = [
  { d: "Mon", v: 1200 }, { d: "Tue", v: 1850 }, { d: "Wed", v: 1620 },
  { d: "Thu", v: 2100 }, { d: "Fri", v: 1980 }, { d: "Sat", v: 1340 }, { d: "Sun", v: 2348 },
];

const RECENT = [
  { who: "edriss@asaan.io", what: "edited Hero headline on /", when: "2m ago" },
  { who: "josef@asaan.io", what: "uploaded 3 files to Media", when: "18m ago" },
  { who: "ojo@asaan.io", what: "published Blog post 'Pay-per-Appointment 101'", when: "1h ago" },
  { who: "edriss@asaan.io", what: "updated FAQ item #2", when: "3h ago" },
];

const TOP_PAGES = [
  { p: "/", views: 5240 }, { p: "/services", views: 2180 },
  { p: "/about", views: 1620 }, { p: "/contact", views: 980 },
  { p: "/career", views: 412 },
];

function AdminDashboard() {
  return (
    <div className="space-y-6 md:space-y-8">
      <div>
        <h1 className="font-display text-2xl md:text-3xl font-bold tracking-tight">Welcome back</h1>
        <p className="mt-1 text-sm text-muted-foreground">Here's what's happening across the asaan website.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {KPIS.map((k) => (
          <div key={k.label} className="rounded-2xl bg-card border border-border p-4 md:p-5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] md:text-[11px] tracking-wider uppercase text-muted-foreground">{k.label}</span>
              <k.icon size={16} className="text-primary" />
            </div>
            <p className="mt-2 font-display text-xl md:text-3xl font-bold tracking-tight">{k.value}</p>
            <p className="mt-1 text-xs text-emerald-600 font-medium">{k.delta}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-4 md:gap-6">
        <div className="lg:col-span-2 rounded-2xl bg-card border border-border p-4 md:p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Traffic — last 7 days</h2>
            <span className="text-xs text-muted-foreground">Mock data</span>
          </div>
          <div className="h-56 md:h-64 w-full">
            <ResponsiveContainer>
              <AreaChart data={CHART}>
                <defs>
                  <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.83 0.16 85)" stopOpacity={0.6} />
                    <stop offset="100%" stopColor="oklch(0.83 0.16 85)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="d" stroke="oklch(0.55 0.02 70)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip cursor={{ stroke: "oklch(0.83 0.16 85 / 0.4)" }} />
                <Area type="monotone" dataKey="v" stroke="oklch(0.55 0.13 70)" strokeWidth={2} fill="url(#area)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl bg-card border border-border p-4 md:p-6">
          <div className="flex items-center gap-2 mb-4">
            <Activity size={16} className="text-primary" />
            <h2 className="font-semibold">Recent activity</h2>
          </div>
          <ul className="space-y-3">
            {RECENT.map((r, i) => (
              <li key={i} className="text-sm">
                <p className="font-medium text-foreground/90 leading-snug">{r.what}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{r.who} · {r.when}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-4 md:gap-6">
        <div className="rounded-2xl bg-card border border-border p-4 md:p-6">
          <h2 className="font-semibold mb-4">Top pages</h2>
          <div className="space-y-2.5">
            {TOP_PAGES.map((p) => {
              const max = TOP_PAGES[0].views;
              const pct = (p.views / max) * 100;
              return (
                <div key={p.p}>
                  <div className="flex justify-between text-sm">
                    <span className="font-mono text-xs text-muted-foreground">{p.p}</span>
                    <span className="font-medium">{p.views.toLocaleString()}</span>
                  </div>
                  <div className="mt-1 h-1.5 rounded-full bg-muted overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl bg-card border border-border p-4 md:p-6">
          <h2 className="font-semibold mb-4">Quick actions</h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { l: "Edit pages", i: FileText, to: "/admin/pages" },
              { l: "Upload media", i: ImageIcon, to: "/admin/media" },
              { l: "New blog post", i: Newspaper, to: "/admin/blog" },
              { l: "Site settings", i: Activity, to: "/admin/settings" },
            ].map((a) => (
              <a key={a.l} href={a.to} className="rounded-xl border border-border p-4 hover:bg-muted transition flex flex-col gap-2">
                <a.i size={18} className="text-primary" />
                <span className="text-sm font-medium">{a.l}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
