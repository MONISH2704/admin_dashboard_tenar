import { useEffect, ReactNode, Fragment } from "react";
import { CheckCircle2, AlertCircle, Clock, X, AlertTriangle } from "lucide-react";

// ─── Badge ────────────────────────────────────────────────────────────────────
export type BadgeVariant = "success" | "warning" | "danger" | "info" | "neutral";

const BADGE_STYLES: Record<BadgeVariant, string> = {
  success: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
  warning: "bg-amber-500/15 text-amber-400 border-amber-500/20",
  danger:  "bg-red-500/15 text-red-400 border-red-500/20",
  info:    "bg-violet-500/15 text-violet-400 border-violet-500/20",
  neutral: "bg-white/[0.06] text-white/50 border-white/10",
};

export function Badge({
  children,
  variant = "neutral",
}: {
  children: ReactNode;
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

// ─── StatusPill ───────────────────────────────────────────────────────────────
export function StatusPill({ status }: { status: string }) {
  const map: Record<string, { variant: BadgeVariant; icon: ReactNode }> = {
    active:   { variant: "success", icon: <CheckCircle2 size={11} /> },
    warning:  { variant: "warning", icon: <AlertCircle size={11} /> },
    inactive: { variant: "neutral", icon: <Clock size={11} /> },
    error:    { variant: "danger",  icon: <AlertCircle size={11} /> },
  };
  const cfg = map[status] ?? map.inactive;
  return (
    <Badge variant={cfg.variant}>
      {cfg.icon}
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>
  );
}

// ─── Skeleton ─────────────────────────────────────────────────────────────────
export function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div className={`rounded-lg bg-white/[0.06] animate-pulse ${className}`} />
  );
}

// ─── Spinner ─────────────────────────────────────────────────────────────────
export function Spinner({ size = 16 }: { size?: number }) {
  return (
    <span
      style={{ width: size, height: size }}
      className="inline-block rounded-full border-2 border-white/20 border-t-white animate-spin"
    />
  );
}

// ─── Toast ────────────────────────────────────────────────────────────────────
export interface ToastProps {
  message: string;
  visible: boolean;
  onClose: () => void;
}
export function Toast({ message, visible, onClose }: ToastProps) {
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

// ─── Button ───────────────────────────────────────────────────────────────────
export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost" | "danger";
  loading?: boolean;
}
export function Button({
  children,
  variant = "primary",
  loading = false,
  className = "",
  disabled,
  ...rest
}: ButtonProps) {
  const base =
    "inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed";
  const styles = {
    primary: "bg-violet-500 hover:bg-violet-400 text-white shadow-lg shadow-violet-500/20",
    ghost:   "bg-white/[0.04] hover:bg-white/[0.08] text-white/70 border border-white/[0.08]",
    danger:  "bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20",
  };
  return (
    <button
      className={`${base} ${styles[variant]} ${className}`}
      disabled={loading || disabled}
      {...rest}
    >
      {loading ? <Spinner size={14} /> : children}
    </button>
  );
}

// ─── Input ────────────────────────────────────────────────────────────────────
export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}
export function Input({ label, error, className = "", ...rest }: InputProps) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-xs font-medium text-white/50 tracking-wide uppercase">
          {label}
        </label>
      )}
      <input
        className={[
          "w-full px-3.5 py-2.5 rounded-lg bg-white/[0.04] border text-sm text-white",
          "placeholder-white/20 outline-none transition-all duration-150",
          error
            ? "border-red-500/50 focus:border-red-500"
            : "border-white/[0.08] focus:border-violet-500/60 focus:bg-white/[0.06]",
          className,
        ].join(" ")}
        {...rest}
      />
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}

// ─── Select ───────────────────────────────────────────────────────────────────
export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: { value: string; label: string }[];
}
export function Select({ label, options, className = "", ...rest }: SelectProps) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-xs font-medium text-white/50 tracking-wide uppercase">
          {label}
        </label>
      )}
      <select
        className={[
          "w-full px-3.5 py-2.5 rounded-lg bg-[#0f1117] border border-white/[0.08]",
          "text-sm text-white outline-none transition-all duration-150 cursor-pointer",
          "focus:border-violet-500/60",
          className,
        ].join(" ")}
        {...rest}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value} className="bg-[#0f1117]">
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

// ─── Table ────────────────────────────────────────────────────────────────────
export function Table({
  headers,
  rows,
  emptyMessage = "No data",
}: {
  headers: string[];
  rows: ReactNode[][];
  emptyMessage?: string;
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
          {rows.length === 0 ? (
            <tr>
              <td
                colSpan={headers.length}
                className="px-4 py-10 text-center text-sm text-white/25"
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            rows.map((row, i) => (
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
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

// ─── Modal ────────────────────────────────────────────────────────────────────
export function Modal({
  open,
  onClose,
  title,
  children,
  footer,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <Fragment>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      {/* Panel */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div
          className="w-full max-w-lg bg-[#13151e] border border-white/[0.08] rounded-2xl shadow-2xl shadow-black/60 pointer-events-auto flex flex-col max-h-[90vh]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.06] shrink-0">
            <h2 className="text-sm font-semibold text-white">{title}</h2>
            <button
              onClick={onClose}
              className="text-white/30 hover:text-white/70 transition-colors"
            >
              <X size={16} />
            </button>
          </div>
          {/* Body */}
          <div className="px-6 py-5 overflow-y-auto flex-1">{children}</div>
          {/* Footer */}
          {footer && (
            <div className="px-6 py-4 border-t border-white/[0.06] flex justify-end gap-2 shrink-0">
              {footer}
            </div>
          )}
        </div>
      </div>
    </Fragment>
  );
}

// ─── ConfirmDialog ────────────────────────────────────────────────────────────
export function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = "Confirm",
  danger = false,
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmLabel?: string;
  danger?: boolean;
}) {
  if (!open) return null;
  return (
    <Fragment>
      <div
        className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div
          className="w-full max-w-sm bg-[#13151e] border border-white/[0.08] rounded-2xl shadow-2xl shadow-black/60 pointer-events-auto p-6 space-y-4"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0 mt-0.5">
              <AlertTriangle size={15} className="text-amber-400" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">{title}</h3>
              <p className="text-xs text-white/45 mt-1 leading-relaxed">
                {description}
              </p>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-1">
            <Button variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button
              variant={danger ? "danger" : "primary"}
              onClick={() => {
                onConfirm();
                onClose();
              }}
            >
              {confirmLabel}
            </Button>
          </div>
        </div>
      </div>
    </Fragment>
  );
}
