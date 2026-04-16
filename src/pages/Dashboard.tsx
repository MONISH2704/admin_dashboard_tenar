import { useState, useEffect } from "react";
import {
  Activity,
  Upload,
  ShieldCheck,
  Bell,
  Plus,
  CheckCircle2,
  AlertCircle,
  Clock,
  RefreshCw,
} from "lucide-react";

// ── SWAP these local shims with your shared imports ──────────────────────────
// import { Badge, Table, Button, Toast, Skeleton } from "@/components/shared";
// ─────────────────────────────────────────────────────────────────────────────

// ── Badge ────────────────────────────────────────────────────────────────────
type BadgeVariant = "success" | "warning" | "danger" | "info" | "neutral";
const BADGE_STYLES: Record<BadgeVariant, string> = {
  success: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
  warning: "bg-amber-500/15 text-amber-400 border-amber-500/20",
  danger: "bg-red-500/15 text-red-400 border-red-500/20",
  info: "bg-violet-500/15 text-violet-400 border-violet-500/20",
  neutral: "bg-white/[0.06] text-white/50 border-white/10",
};
function Badge({
  children,
  variant = "neutral",
}: {
  children: React.ReactNode;
  variant?: BadgeVariant;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium border ${BADGE_STYLES[variant]}`}
    >
      {children}
    </span>
  );
}

// ── StatusPill ────────────────────────────────────────────────────────────────
function StatusPill({ status }: { status: string }) {
  const map: Record<string, { variant: BadgeVariant; icon: React.ReactNode }> =
    {
      active: {
        variant: "success",
        icon: <CheckCircle2 size={11} />,
      },
      warning: {
        variant: "warning",
        icon: <AlertCircle size={11} />,
      },
      inactive: {
        variant: "neutral",
        icon: <Clock size={11} />,
      },
      error: {
        variant: "danger",
        icon: <AlertCircle size={11} />,
      },
    };
  const cfg = map[status] ?? map.inactive;
  return (
    <Badge variant={cfg.variant}>
      {cfg.icon}
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>
  );
}

// ── Skeleton ──────────────────────────────────────────────────────────────────
function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      className={`rounded-lg bg-white/[0.06] animate-pulse ${className}`}
    />
  );
}

// ── Toast ─────────────────────────────────────────────────────────────────────
interface ToastProps {
  message: string;
  visible: boolean;
  onClose: () => void;
}
function Toast({ message, visible, onClose }: ToastProps) {
  useEffect(() => {
    if (visible) {
      const t = setTimeout(onClose, 3200);
      return () => clearTimeout(t);
    }
  }, [visible, onClose]);

  return (
    <div
      className={[
        "fixed bottom-6 right-6 z-50 flex items-center gap-3",
        "bg-[#1a1d2a] border border-white/[0.1] rounded-xl px-4 py-3 shadow-2xl shadow-black/60",
        "transition-all duration-300 ease-out",
        visible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-4 pointer-events-none",
      ].join(" ")}
    >
      <div className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
        <CheckCircle2 size={13} className="text-emerald-400" />
      </div>
      <span className="text-sm text-white/80">{message}</span>
      <button
        onClick={onClose}
        className="ml-2 text-white/25 hover:text-white/60 text-lg leading-none"
      >
        ×
      </button>
    </div>
  );
}

// ── Table (thin wrapper) ──────────────────────────────────────────────────────
function Table({
  headers,
  rows,
}: {
  headers: string[];
  rows: React.ReactNode[][];
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-white/[0.06]">
            {headers.map((h) => (
              <th
                key={h}
                className="text-left text-xs font-medium text-white/35 uppercase tracking-wide px-4 py-3"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={i}
              className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors"
            >
              {row.map((cell, j) => (
                <td key={j} className="px-4 py-3 text-white/70">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ── Button ────────────────────────────────────────────────────────────────────
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost";
}
function Button({
  children,
  variant = "primary",
  className = "",
  ...rest
}: ButtonProps) {
  const base =
    "inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150";
  const styles = {
    primary:
      "bg-violet-500 hover:bg-violet-400 text-white shadow-lg shadow-violet-500/20",
    ghost:
      "bg-white/[0.04] hover:bg-white/[0.08] text-white/70 border border-white/[0.08]",
  };
  return (
    <button className={`${base} ${styles[variant]} ${className}`} {...rest}>
      {children}
    </button>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// DASHBOARD DATA
// ─────────────────────────────────────────────────────────────────────────────

const STATS = [
  {
    label: "Active Exporters",
    value: "24",
    delta: "+3 this week",
    icon: Upload,
    color: "text-violet-400",
    bg: "bg-violet-500/10",
    border: "border-violet-500/20",
  },
  {
    label: "Rules Enforced",
    value: "148",
    delta: "+12 today",
    icon: ShieldCheck,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
  },
  {
    label: "Active Alerts",
    value: "7",
    delta: "2 critical",
    icon: Bell,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
  },
  {
    label: "Uptime",
    value: "99.9%",
    delta: "Last 30 days",
    icon: Activity,
    color: "text-sky-400",
    bg: "bg-sky-500/10",
    border: "border-sky-500/20",
  },
];

const EXPORTERS = [
  {
    name: "prometheus-main",
    endpoint: ":9090/metrics",
    type: "Prometheus",
    status: "active",
    lastSeen: "2s ago",
    rules: 34,
  },
  {
    name: "grafana-agent",
    endpoint: ":9091/metrics",
    type: "Grafana",
    status: "active",
    lastSeen: "8s ago",
    rules: 22,
  },
  {
    name: "node-exporter-01",
    endpoint: ":9100/metrics",
    type: "Node",
    status: "warning",
    lastSeen: "45s ago",
    rules: 18,
  },
  {
    name: "loki-exporter",
    endpoint: ":3100/metrics",
    type: "Loki",
    status: "active",
    lastSeen: "3s ago",
    rules: 9,
  },
  {
    name: "blackbox-exporter",
    endpoint: ":9115/metrics",
    type: "Blackbox",
    status: "inactive",
    lastSeen: "12m ago",
    rules: 5,
  },
  {
    name: "tempo-exporter",
    endpoint: ":3200/metrics",
    type: "Tempo",
    status: "error",
    lastSeen: "2h ago",
    rules: 0,
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// DASHBOARD PAGE
// ─────────────────────────────────────────────────────────────────────────────

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(false);
  const [toastMsg, setToastMsg] = useState("");

  // Simulate data loading
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1400);
    return () => clearTimeout(t);
  }, []);

  function showToast(msg: string) {
    setToastMsg(msg);
    setToast(true);
  }

  function handleCreateRule() {
    showToast("Rule created successfully!");
  }

  function handleRefresh() {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      showToast("Data refreshed.");
    }, 800);
  }

  const tableHeaders = [
    "Exporter",
    "Endpoint",
    "Type",
    "Status",
    "Last Seen",
    "Rules",
  ];
  const tableRows = EXPORTERS.map((e) => [
    <span className="font-mono text-xs text-white/80">{e.name}</span>,
    <span className="font-mono text-xs text-white/40">{e.endpoint}</span>,
    <Badge variant="info">{e.type}</Badge>,
    <StatusPill status={e.status} />,
    <span className="text-xs text-white/40">{e.lastSeen}</span>,
    <span className="text-xs tabular-nums text-white/60">{e.rules}</span>,
  ]);

  return (
    <div className="px-8 py-8 space-y-8 max-w-6xl mx-auto">
      {/* ── Header ────────────────────────────────────── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white tracking-tight">
            Dashboard
          </h1>
          <p className="text-sm text-white/35 mt-0.5">
            Monitor exporters, rules, and alerts
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" onClick={handleRefresh}>
            <RefreshCw size={14} />
            Refresh
          </Button>
          {/* ── SWAP: <Button onClick={handleCreateRule}>…</Button> ── */}
          <Button onClick={handleCreateRule}>
            <Plus size={14} />
            Create Rule
          </Button>
        </div>
      </div>

      {/* ── Stats grid ────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map(({ label, value, delta, icon: Icon, color, bg, border }) =>
          loading ? (
            <div
              key={label}
              className="rounded-xl border border-white/[0.06] bg-[#13151e] p-5 space-y-3"
            >
              {/* ── SWAP: <Skeleton className="h-8 w-8 rounded-lg" /> ── */}
              <Skeleton className="h-8 w-8 rounded-lg" />
              <Skeleton className="h-4 w-16" />
              <Skeleton className="h-7 w-12" />
            </div>
          ) : (
            <div
              key={label}
              className={`rounded-xl border ${border} ${bg} p-5 space-y-3 transition-all duration-300`}
            >
              <div
                className={`w-8 h-8 rounded-lg ${bg} border ${border} flex items-center justify-center`}
              >
                <Icon size={15} className={color} />
              </div>
              <p className="text-xs text-white/40 font-medium">{label}</p>
              <div>
                <p className="text-2xl font-bold text-white tracking-tight">
                  {value}
                </p>
                <p className="text-xs text-white/30 mt-0.5">{delta}</p>
              </div>
            </div>
          )
        )}
      </div>

      {/* ── Exporters table ────────────────────────────── */}
      <div className="rounded-xl border border-white/[0.06] bg-[#13151e] overflow-hidden">
        <div className="flex items-center justify-between px-4 py-4 border-b border-white/[0.06]">
          <div>
            <h2 className="text-sm font-semibold text-white">
              Active Exporters
            </h2>
            <p className="text-xs text-white/30 mt-0.5">
              {EXPORTERS.length} exporters registered
            </p>
          </div>
          <Badge variant="info">{EXPORTERS.length} total</Badge>
        </div>

        {loading ? (
          <div className="p-4 space-y-3">
            {/* ── SWAP: <Skeleton className="h-10 w-full" /> × 4 ── */}
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} className="h-10 w-full" />
            ))}
          </div>
        ) : (
          /* ── SWAP: <Table headers={tableHeaders} rows={tableRows} /> ── */
          <Table headers={tableHeaders} rows={tableRows} />
        )}
      </div>

      {/* ── Toast ── */}
      <Toast
        message={toastMsg}
        visible={toast}
        onClose={() => setToast(false)}
      />
    </div>
  );
}

// Export shared sub-components for potential re-use from shared/
export { Badge, StatusPill, Skeleton, Toast };