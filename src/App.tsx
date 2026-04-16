import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { CheckCircle2 } from "lucide-react";
import AdminLogin from "./pages/AdminLogin";
import Dashboard from "./pages/Dashboard";
import Summarize from "./pages/Summarize";
import Rules from "./pages/Rules";
import AdminLayout from "./layout/AdminLayout";
import AdminRoute from "./routes/AdminRoute";
import { RulesProvider } from "./context/RulesContext";

function ToastPortal() {
  const [visible, setVisible] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    (window as any).__showToast = (m: string) => {
      setMsg(m);
      setVisible(true);
      setTimeout(() => setVisible(false), 3200);
    };
  }, []);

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
      <span className="text-sm text-white/80">{msg}</span>
      <button
        onClick={() => setVisible(false)}
        className="ml-2 text-white/25 hover:text-white/60 text-lg leading-none"
      >
        x
      </button>
    </div>
  );
}

function Placeholder({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex flex-col items-center justify-center h-full min-h-[60vh] gap-3 text-center px-8">
      <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-lg">
        🚧
      </div>
      <h2 className="text-base font-semibold text-white">{title}</h2>
      <p className="text-sm text-white/35">{description}</p>
      <p className="text-xs text-white/20 mt-1">Coming in a future sprint</p>
    </div>
  );
}

export default function App() {
  return (
    <RulesProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/admin/login" replace />} />
          <Route path="/admin/login" element={<AdminLogin />} />

          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminLayout />
              </AdminRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="summarize" element={<Summarize />} />
            <Route path="rules" element={<Rules />} />
            <Route path="exporters" element={<Placeholder title="Exporters" description="Configure metric exporters" />} />
            <Route path="alerts" element={<Placeholder title="Alerts" description="View and manage alerts" />} />
          </Route>

          <Route path="*" element={<Navigate to="/admin/login" replace />} />
        </Routes>
        <ToastPortal />
      </BrowserRouter>
    </RulesProvider>
  );
}