import { createFileRoute } from "@tanstack/react-router";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, PieChart, Pie, Cell, Legend } from "recharts";
import { Download } from "lucide-react";

export const Route = createFileRoute("/admin/analytics")({
  component: AnalyticsPage,
});

const TRAFFIC = Array.from({ length: 30 }).map((_, i) => ({
  d: `D${i + 1}`,
  views: 800 + Math.round(Math.sin(i / 3) * 250 + Math.random() * 400 + i * 20),
}));

const SOURCES = [
  { name: "Google", value: 48, color: "oklch(0.83 0.16 85)" },
  { name: "Direct", value: 22, color: "oklch(0.55 0.13 70)" },
  { name: "Social", value: 18, color: "oklch(0.7 0.12 130)" },
  { name: "Referral", value: 12, color: "oklch(0.45 0.02 70)" },
];

const FORMS = [
  { name: "Sarah Klein", email: "sarah@klein-logistik.de", company: "Klein Logistik", date: "Apr 30", status: "New" },
  { name: "Markus Weber", email: "m.weber@bautech.de", company: "BauTech GmbH", date: "Apr 28", status: "Contacted" },
  { name: "Lina Fenix", email: "lina@studio-fenix.com", company: "Studio Fenix", date: "Apr 26", status: "Booked" },
  { name: "Jonas Berg", email: "jonas@nordcare.no", company: "NordCare", date: "Apr 24", status: "Booked" },
];

function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold tracking-tight">Analytics</h1>
          <p className="mt-1 text-sm text-muted-foreground">Connect Google Analytics 4 or Plausible from Settings to replace mock data.</p>
        </div>
        <button className="h-10 px-4 rounded-xl border border-border bg-background text-sm font-medium hover:bg-muted inline-flex items-center gap-2">
          <Download size={16} /> Export CSV
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-4 md:gap-6">
        <div className="lg:col-span-2 rounded-2xl bg-card border border-border p-4 md:p-6">
          <h2 className="font-semibold mb-4">Page views — last 30 days</h2>
          <div className="h-64 md:h-72">
            <ResponsiveContainer>
              <AreaChart data={TRAFFIC}>
                <defs>
                  <linearGradient id="ag" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.83 0.16 85)" stopOpacity={0.6} />
                    <stop offset="100%" stopColor="oklch(0.83 0.16 85)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="d" stroke="oklch(0.55 0.02 70)" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="views" stroke="oklch(0.55 0.13 70)" strokeWidth={2} fill="url(#ag)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl bg-card border border-border p-4 md:p-6">
          <h2 className="font-semibold mb-4">Traffic sources</h2>
          <div className="h-56">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={SOURCES} dataKey="value" nameKey="name" innerRadius={45} outerRadius={75} paddingAngle={2}>
                  {SOURCES.map((s) => <Cell key={s.name} fill={s.color} />)}
                </Pie>
                <Legend wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-card border border-border overflow-hidden">
        <div className="p-4 md:p-5 border-b border-border flex items-center justify-between">
          <h2 className="font-semibold">Form submissions</h2>
          <span className="text-xs text-muted-foreground">{FORMS.length} new this week</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[560px]">
            <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="text-left p-3 md:p-4">Name</th>
                <th className="text-left p-3 md:p-4">Company</th>
                <th className="text-left p-3 md:p-4">Email</th>
                <th className="text-left p-3 md:p-4">Date</th>
                <th className="text-left p-3 md:p-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {FORMS.map((f) => (
                <tr key={f.email} className="border-t border-border">
                  <td className="p-3 md:p-4 font-medium">{f.name}</td>
                  <td className="p-3 md:p-4 text-muted-foreground">{f.company}</td>
                  <td className="p-3 md:p-4 text-muted-foreground">{f.email}</td>
                  <td className="p-3 md:p-4 text-muted-foreground">{f.date}</td>
                  <td className="p-3 md:p-4">
                    <span className={`inline-flex h-7 px-2.5 items-center rounded-full text-xs font-medium ${
                      f.status === "Booked" ? "bg-emerald-100 text-emerald-700"
                      : f.status === "Contacted" ? "bg-primary/20 text-foreground"
                      : "bg-muted text-muted-foreground"
                    }`}>{f.status}</span>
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
