import { useState, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Zap, ArrowRight, Eye, EyeOff } from "lucide-react";

// ── Import your shared components ──────────────────
// import { Input, Button } from "@/components/shared";
// ── For now, inline lightweight versions to keep the
//    file self-contained. Swap these with your actual
//    shared imports when wiring into your project. ──

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}
function Input({ label, error, className = "", ...rest }: InputProps) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-xs font-medium text-white/50 tracking-wide uppercase">
          {label}
        </label>
      )}
      <input
        className={[
          "w-full px-3.5 py-2.5 rounded-lg bg-white/[0.04] border",
          "text-sm text-white placeholder-white/20 outline-none",
          "transition-all duration-150",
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

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
}
function Button({ children, loading, className = "", ...rest }: ButtonProps) {
  return (
    <button
      className={[
        "w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg",
        "bg-violet-500 hover:bg-violet-400 active:bg-violet-600",
        "text-sm font-semibold text-white shadow-lg shadow-violet-500/20",
        "transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed",
        className,
      ].join(" ")}
      disabled={loading || rest.disabled}
      {...rest}
    >
      {loading ? (
        <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
      ) : (
        children
      )}
    </button>
  );
}

// ───────────────────────────────────────────────────

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setLoading(true);

    // ── Mock auth — replace with real API call ──
    setTimeout(() => {
      localStorage.setItem(
        "auth",
        JSON.stringify({ token: "abc123", role: "admin" })
      );
      navigate("/admin", { replace: true });
    }, 900);
  }

  return (
    <div className="min-h-screen bg-[#0f1117] flex items-center justify-center p-4">
      {/* Ambient glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-violet-600/10 blur-[120px]" />
      </div>

      <div className="w-full max-w-sm relative">
        {/* Card */}
        <div className="bg-[#13151e] rounded-2xl border border-white/[0.07] p-8 shadow-2xl shadow-black/50">
          {/* Logo */}
          <div className="flex flex-col items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-violet-500 flex items-center justify-center shadow-lg shadow-violet-500/40">
              <Zap size={18} className="text-white" />
            </div>
            <div className="text-center">
              <h1 className="text-lg font-semibold text-white tracking-tight">
                Admin Console
              </h1>
              <p className="text-xs text-white/35 mt-0.5">
                Sign in to continue
              </p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* 
              ─── SWAP WITH SHARED COMPONENT ────────────
              <Input
                label="Email"
                type="email"
                placeholder="admin@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
              ─────────────────────────────────────────── 
            */}
            <Input
              label="Email"
              type="email"
              placeholder="admin@example.com"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            {/* Password with visibility toggle */}
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-white/50 tracking-wide uppercase">
                Password
              </label>
              <div className="relative">
                {/* 
                  ─── SWAP WITH SHARED COMPONENT ────────
                  <Input
                    type={showPw ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                  />
                  ──────────────────────────────────────── 
                */}
                <input
                  type={showPw ? "text" : "password"}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 pr-10 rounded-lg bg-white/[0.04] border border-white/[0.08] focus:border-violet-500/60 focus:bg-white/[0.06] text-sm text-white placeholder-white/20 outline-none transition-all duration-150"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/25 hover:text-white/60 transition-colors"
                >
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            {/* 
              ─── SWAP WITH SHARED COMPONENT ────────────
              <Button type="submit" loading={loading}>
                Sign in <ArrowRight size={14}/>
              </Button>
              ─────────────────────────────────────────── 
            */}
            <Button type="submit" loading={loading}>
              Sign in <ArrowRight size={14} />
            </Button>
          </form>

          <p className="text-center text-xs text-white/20 mt-6">
            Enter any email &amp; password to continue
          </p>
        </div>
      </div>
    </div>
  );
}