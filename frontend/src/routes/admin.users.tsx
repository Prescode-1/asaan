import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Search, MoreHorizontal } from "lucide-react";

export const Route = createFileRoute("/admin/users")({
  component: UsersAdmin,
});

const USERS = [
  { name: "Edriss Habibi", email: "edriss@asaan.io", role: "Admin", last: "2 min ago" },
  { name: "Josef Klein", email: "josef@asaan.io", role: "Admin", last: "18 min ago" },
  { name: "Ojo Williams", email: "ojo@asaan.io", role: "Editor", last: "1 hour ago" },
  { name: "Marie Dubois", email: "marie@asaan.io", role: "Editor", last: "yesterday" },
  { name: "Tomás Rivera", email: "tomas@asaan.io", role: "Viewer", last: "3 days ago" },
];

const LOG = [
  { who: "edriss@asaan.io", what: "Edited Hero headline (Home)", when: "2 min ago" },
  { who: "josef@asaan.io", what: "Uploaded 3 files to Media", when: "18 min ago" },
  { who: "ojo@asaan.io", what: "Published 'Pay-per-Appointment 101'", when: "1 hour ago" },
  { who: "marie@asaan.io", what: "Updated FAQ item #2", when: "3 hours ago" },
  { who: "edriss@asaan.io", what: "Reset password for tomas@asaan.io", when: "yesterday" },
];

function UsersAdmin() {
  const [q, setQ] = useState("");
  const filtered = USERS.filter((u) => (u.name + u.email).toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold tracking-tight">Users & Roles</h1>
          <p className="mt-1 text-sm text-muted-foreground">Admins can edit anything. Editors edit content. Viewers can only preview.</p>
        </div>
        <button className="h-11 px-5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold inline-flex items-center gap-2">
          <Plus size={16} /> Invite user
        </button>
      </div>

      <div className="rounded-2xl bg-card border border-border overflow-hidden">
        <div className="p-3 border-b border-border flex items-center gap-2">
          <Search size={16} className="text-muted-foreground ml-2" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by name or email…"
            className="flex-1 h-10 bg-transparent text-base focus:outline-none"
          />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[560px]">
            <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="text-left p-3 md:p-4">User</th>
                <th className="text-left p-3 md:p-4">Role</th>
                <th className="text-left p-3 md:p-4">Last active</th>
                <th className="p-3 md:p-4" />
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => (
                <tr key={u.email} className="border-t border-border">
                  <td className="p-3 md:p-4">
                    <p className="font-medium">{u.name}</p>
                    <p className="text-xs text-muted-foreground">{u.email}</p>
                  </td>
                  <td className="p-3 md:p-4">
                    <span className={`inline-flex h-7 px-2.5 items-center rounded-full text-xs font-medium ${
                      u.role === "Admin" ? "bg-primary/20 text-foreground"
                      : u.role === "Editor" ? "bg-accent text-accent-foreground"
                      : "bg-muted text-muted-foreground"
                    }`}>{u.role}</span>
                  </td>
                  <td className="p-3 md:p-4 text-muted-foreground">{u.last}</td>
                  <td className="p-3 md:p-4 text-right">
                    <button className="h-9 w-9 inline-flex items-center justify-center rounded-lg hover:bg-muted">
                      <MoreHorizontal size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-2xl bg-card border border-border p-4 md:p-6">
        <h2 className="font-semibold mb-4">Activity log</h2>
        <ul className="space-y-3">
          {LOG.map((l, i) => (
            <li key={i} className="text-sm flex items-start gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary" />
              <div>
                <p className="font-medium">{l.what}</p>
                <p className="text-xs text-muted-foreground">{l.who} · {l.when}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
