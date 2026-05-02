import { createFileRoute, Link, Outlet, useRouterState, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  FileText,
  Image as ImageIcon,
  Users,
  Newspaper,
  Settings as SettingsIcon,
  BarChart3,
  LogOut,
  Menu,
  X,
  ShieldCheck,
} from "lucide-react";
import { useLang } from "@/i18n/LangContext";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [{ title: "Admin · asaan" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: AdminLayout,
});

const STORAGE_KEY = "asaan-admin-auth";

function AdminLayout() {
  const navigate = useNavigate();
  const { t, lang } = useLang();
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pwd, setPwd] = useState("");
  const [err, setErr] = useState("");
  const { location } = useRouterState();

  const NAV = [
    { to: "/admin", label: t.admin.nav.dashboard, icon: LayoutDashboard, exact: true },
    { to: "/admin/pages", label: t.admin.nav.pages, icon: FileText },
    { to: "/admin/media", label: t.admin.nav.media, icon: ImageIcon },
    { to: "/admin/users", label: t.admin.nav.users, icon: Users },
    { to: "/admin/blog", label: t.admin.nav.blog, icon: Newspaper },
    { to: "/admin/analytics", label: t.admin.nav.analytics, icon: BarChart3 },
    { to: "/admin/settings", label: t.admin.nav.settings, icon: SettingsIcon },
  ];

  useEffect(() => {
    try {
      const v = window.sessionStorage.getItem(STORAGE_KEY);
      setAuthed(v === "ok");
    } catch {
      setAuthed(false);
    }
  }, []);

  if (authed === null) return null;

  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            // Demo gate only — real auth comes from Antigravity backend.
            if (pwd === "admin" || pwd === "asaan2026") {
              window.sessionStorage.setItem(STORAGE_KEY, "ok");
              setAuthed(true);
              setErr("");
            } else {
              setErr(
                lang === "de"
                  ? "Falsches Passwort. (demo: admin)"
                  : "Incorrect password. (demo: admin)",
              );
            }
          }}
          className="w-full max-w-sm rounded-3xl bg-card border border-border p-8 shadow-(--shadow-card)"
        >
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-2xl bg-primary flex items-center justify-center">
              <ShieldCheck size={20} />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold tracking-tight">{t.admin.sign_in}</h1>
              <p className="text-xs text-muted-foreground">{t.admin.workspace}</p>
            </div>
          </div>
          <label className="mt-6 block text-xs font-semibold tracking-wider uppercase text-muted-foreground">
            {t.admin.password}
          </label>
          <input
            type="password"
            autoFocus
            value={pwd}
            onChange={(e) => setPwd(e.target.value)}
            className="mt-2 w-full h-12 rounded-xl border border-input bg-background px-4 text-base focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="••••••••"
          />
          {err && <p className="mt-2 text-xs text-destructive">{err}</p>}
          <button
            type="submit"
            className="mt-5 w-full h-12 rounded-xl bg-primary text-primary-foreground font-semibold text-base hover:opacity-90 transition"
          >
            {t.admin.sign_in_btn}
          </button>
          <p className="mt-4 text-[11px] text-muted-foreground leading-relaxed">
            {t.admin.demo_msg}
          </p>
        </form>
      </div>
    );
  }

  const isActive = (to: string, exact?: boolean) =>
    exact ? location.pathname === to : location.pathname.startsWith(to);

  return (
    <div className="min-h-screen bg-muted/30 flex">
      {/* Sidebar — desktop */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-border bg-card">
        <SidebarBody
          isActive={isActive}
          onNavigate={() => {}}
          onLogout={() => {
            window.sessionStorage.removeItem(STORAGE_KEY);
            setAuthed(false);
            navigate({ to: "/admin" });
          }}
        />
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileOpen(false)} />
          <aside className="relative w-72 max-w-[85vw] bg-card flex flex-col animate-slide-in-right">
            <SidebarBody
              isActive={isActive}
              onNavigate={() => setMobileOpen(false)}
              onLogout={() => {
                window.sessionStorage.removeItem(STORAGE_KEY);
                setAuthed(false);
                setMobileOpen(false);
                navigate({ to: "/admin" });
              }}
            />
          </aside>
        </div>
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 flex items-center gap-3 px-4 md:px-6 h-14 border-b border-border bg-card/80 backdrop-blur">
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 -ml-2 rounded-lg hover:bg-muted"
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-muted-foreground tracking-wider uppercase">Admin</p>
            <p className="font-semibold truncate">{breadcrumb(location.pathname, t)}</p>
          </div>
          <Link
            to="/"
            className="hidden sm:inline-flex h-9 px-3 items-center rounded-full text-xs font-medium border border-border bg-background hover:bg-muted"
          >
            {t.admin.view_site}
          </Link>
        </header>
        <main className="flex-1 p-4 md:p-6 lg:p-8 max-w-full overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );

  function SidebarBody({
    isActive,
    onNavigate,
    onLogout,
  }: {
    isActive: (to: string, exact?: boolean) => boolean;
    onNavigate: () => void;
    onLogout: () => void;
  }) {
    return (
      <>
        <div className="h-16 px-5 flex items-center justify-between border-b border-border">
          <Link to="/admin" onClick={onNavigate} className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center font-display font-bold">
              a
            </div>
            <div className="leading-tight">
              <p className="font-display font-bold text-sm">asaan</p>
              <p className="text-[10px] text-muted-foreground tracking-widest uppercase">Admin</p>
            </div>
          </Link>
          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden p-1.5 rounded-md hover:bg-muted"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {NAV.map((n) => {
            const active = isActive(n.to, n.exact);
            return (
              <Link
                key={n.to}
                to={n.to as "/admin"}
                onClick={onNavigate}
                className={`flex items-center gap-3 px-3 h-11 rounded-xl text-sm font-medium transition ${
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground/80 hover:bg-muted"
                }`}
              >
                <n.icon size={18} />
                <span>{n.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="p-3 border-t border-border">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-3 h-11 rounded-xl text-sm font-medium text-foreground/80 hover:bg-muted"
          >
            <LogOut size={18} /> {t.admin.sign_out}
          </button>
          <p className="mt-3 px-2 text-[10px] text-muted-foreground leading-relaxed">
            {t.admin.demo_msg}
          </p>
        </div>
      </>
    );
  }
}

function breadcrumb(path: string, t: any) {
  if (path === "/admin") return t.admin.nav.dashboard;
  const last = path.replace("/admin/", "").split("/")[0];
  if (!last) return t.admin.nav.dashboard;
  
  // Try to find the label in NAV-like mapping
  const labels: Record<string, string> = {
    pages: t.admin.nav.pages,
    media: t.admin.nav.media,
    users: t.admin.nav.users,
    blog: t.admin.nav.blog,
    analytics: t.admin.nav.analytics,
    settings: t.admin.nav.settings,
  };

  return labels[last] || last.charAt(0).toUpperCase() + last.slice(1).replace(/-/g, " ");
}
