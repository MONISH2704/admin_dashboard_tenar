import { NavLink, Outlet, useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  ShieldCheck,
  Upload,
  Bell,
  LogOut,
  ChevronRight,
  Zap,
  Sparkles,
} from "lucide-react";

const NAV_LINKS = [
  { label: "Dashboard",  to: "/admin",           icon: LayoutDashboard, end: true },
  { label: "Summarize",  to: "/admin/summarize",  icon: Sparkles },
  { label: "Rules",      to: "/admin/rules",      icon: ShieldCheck },
  { label: "Exporters",  to: "/admin/exporters",  icon: Upload },
  { label: "Alerts",     to: "/admin/alerts",     icon: Bell },
];

const PAGE_LABELS: Record<string, string> = {
  "/admin":           "Dashboard",
  "/admin/summarize": "Summarize",
  "/admin/rules":     "Rules",
  "/admin/exporters": "Exporters",
  "/admin/alerts":    "Alerts",
};

export default function AdminLayout() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const pageLabel = PAGE_LABELS[pathname] ?? "Dashboard";

  function handleLogout() {
    localStorage.removeItem("auth");
    navigate("/admin/login", { replace: true });
  }

  return (
    <div className="flex h-screen bg-[#0f1117] font-sans text-white overflow-hidden">
      {/* Sidebar */}
      <aside className="w-56 shrink-0 flex flex-col border-r border-white/[0.06] bg-[#13151e]">
        <div className="flex items-center gap-2.5 px-5 py-5 border-b border-white/[0.06]">
          <div className="w-7 h-7 rounded-lg bg-violet-500 flex items-center justify-center shadow-lg shadow-violet-500/30">
            <Zap size={14} className="text-white" />
          </div>
          <span className="text-sm font-semibold tracking-tight text-white/90">AdminConsole</span>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {NAV_LINKS.map(({ label, to, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                [
                  "group flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all duration-150",
                  isActive
                    ? "bg-violet-500/15 text-violet-300 font-medium"
                    : "text-white/40 hover:text-white/80 hover:bg-white/[0.04]",
                ].join(" ")
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    size={15}
                    className={isActive ? "text-violet-400" : "text-white/30 group-hover:text-white/60"}
                  />
                  <span className="flex-1">{label}</span>
                  {isActive && <ChevronRight size={12} className="text-violet-400/60" />}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="px-3 pb-4 border-t border-white/[0.06] pt-3">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-all duration-150"
          >
            <LogOut size={14} />
            <span>Log out</span>
          </button>
        </div>
      </aside>

      {/* Right panel */}
      <div className="flex flex-col flex-1 min-w-0">
        <header className="h-14 shrink-0 flex items-center justify-between px-6 border-b border-white/[0.06] bg-[#0f1117]">
          <div className="flex items-center gap-2 text-xs text-white/30">
            <span>Admin</span>
            <ChevronRight size={12} />
            <span className="text-white/60">{pageLabel}</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400/50" />
            <span className="text-xs text-white/40">All systems nominal</span>
            <div className="w-7 h-7 rounded-full bg-violet-500/20 border border-violet-500/30 flex items-center justify-center text-[11px] font-semibold text-violet-300">
              A
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto bg-[#0f1117]">
          <Outlet />
        </main>
      </div>
    </div>
  );
}