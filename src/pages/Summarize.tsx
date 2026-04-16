import { useState } from "react";
import { Sparkles, FileText, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  Button,
  Input,
  Select,
  Skeleton,
  Toast,
  ConfirmDialog,
} from "@/components/shared";
import { useRules } from "@/context/RulesContext";
import type { Rule } from "@/context/RulesContext";

type Severity = Rule["severity"];

interface RuleForm {
  name: string;
  hsCodes: string;
  destination: string;
  docs: string;
  dates: string;
  severity: Severity;
}

const EMPTY_FORM: RuleForm = {
  name: "",
  hsCodes: "",
  destination: "",
  docs: "",
  dates: "",
  severity: "medium",
};

const SEVERITY_OPTIONS = [
  { value: "low",      label: "Low" },
  { value: "medium",   label: "Medium" },
  { value: "high",     label: "High" },
  { value: "critical", label: "Critical" },
];

// Simulate extracting structured data from text
function mockSummarize(text: string): RuleForm {
  const lower = text.toLowerCase();
  return {
    name: lower.includes("textile")
      ? "Textile export restriction"
      : lower.includes("electronic")
      ? "Electronics duty rule"
      : "Custom trade rule",
    hsCodes: lower.includes("textile")
      ? "5208, 5209, 5210"
      : lower.includes("electronic")
      ? "8471, 8473, 8517"
      : "0000",
    destination: lower.includes("eu")
      ? "EU"
      : lower.includes("us") || lower.includes("united states")
      ? "US"
      : lower.includes("uk")
      ? "UK"
      : "Global",
    docs: "Commercial Invoice, Packing List, Certificate of Origin",
    dates: `${new Date().getFullYear()}-01-01 – ${new Date().getFullYear()}-12-31`,
    severity: lower.includes("critical")
      ? "critical"
      : lower.includes("high")
      ? "high"
      : lower.includes("low")
      ? "low"
      : "medium",
  };
}

export default function Summarize() {
  const navigate = useNavigate();
  const { addRule } = useRules();

  const [text, setText] = useState("");
  const [summarizing, setSummarizing] = useState(false);
  const [form, setForm] = useState<RuleForm | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [toast, setToast] = useState(false);

  function handleSummarize() {
    if (!text.trim()) return;
    setSummarizing(true);
    setForm(null);
    setTimeout(() => {
      setForm(mockSummarize(text));
      setSummarizing(false);
    }, 1600);
  }

  function handleField<K extends keyof RuleForm>(key: K, value: RuleForm[K]) {
    setForm((prev) => (prev ? { ...prev, [key]: value } : prev));
  }

  function handleConfirmCreate() {
    if (!form) return;
    addRule(form);
    setForm(null);
    setText("");
    setToast(true);
    setTimeout(() => navigate("/admin/rules"), 1200);
  }

  return (
    <div className="px-8 py-8 max-w-3xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-xl font-semibold text-white tracking-tight">
          Summarize &amp; Create Rule
        </h1>
        <p className="text-sm text-white/35 mt-0.5">
          Paste trade document text — we'll extract a structured rule for you.
        </p>
      </div>

      {/* Input card */}
      <div className="rounded-xl border border-white/[0.06] bg-[#13151e] p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-medium text-white/40 uppercase tracking-wide">
          <FileText size={13} />
          Document text
        </div>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste your trade document, regulation, or compliance text here…"
          rows={6}
          className="w-full px-3.5 py-3 rounded-lg bg-white/[0.03] border border-white/[0.07] text-sm text-white placeholder-white/20 outline-none resize-none focus:border-violet-500/50 focus:bg-white/[0.05] transition-all duration-150"
        />
        <div className="flex justify-end">
          <Button
            onClick={handleSummarize}
            loading={summarizing}
            disabled={!text.trim()}
          >
            <Sparkles size={14} />
            Summarize
          </Button>
        </div>
      </div>

      {/* Skeleton while loading */}
      {summarizing && (
        <div className="rounded-xl border border-white/[0.06] bg-[#13151e] p-6 space-y-4">
          <Skeleton className="h-4 w-40" />
          <div className="grid grid-cols-2 gap-4">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-10 w-full" />
            ))}
          </div>
          <Skeleton className="h-4 w-24 ml-auto" />
        </div>
      )}

      {/* Extracted form */}
      {!summarizing && form && (
        <div className="rounded-xl border border-violet-500/20 bg-[#13151e] p-6 space-y-5">
          <div className="flex items-center gap-2 text-xs font-medium text-violet-400 uppercase tracking-wide">
            <Sparkles size={13} />
            Extracted rule — review &amp; edit
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <Input
                label="Rule name"
                value={form.name}
                onChange={(e) => handleField("name", e.target.value)}
                placeholder="e.g. Textile export restriction"
              />
            </div>
            <Input
              label="HS codes"
              value={form.hsCodes}
              onChange={(e) => handleField("hsCodes", e.target.value)}
              placeholder="e.g. 5208, 5209"
            />
            <Input
              label="Destination"
              value={form.destination}
              onChange={(e) => handleField("destination", e.target.value)}
              placeholder="e.g. EU, US, Global"
            />
            <div className="sm:col-span-2">
              <Input
                label="Required documents"
                value={form.docs}
                onChange={(e) => handleField("docs", e.target.value)}
                placeholder="e.g. CO, Invoice, B/L"
              />
            </div>
            <Input
              label="Applicable dates"
              value={form.dates}
              onChange={(e) => handleField("dates", e.target.value)}
              placeholder="e.g. 2024-01-01 – 2024-12-31"
            />
            <Select
              label="Severity"
              value={form.severity}
              options={SEVERITY_OPTIONS}
              onChange={(e) =>
                handleField("severity", e.target.value as Severity)
              }
            />
          </div>

          <div className="flex justify-end pt-1">
            <Button onClick={() => setConfirmOpen(true)}>
              Create Rule
              <ArrowRight size={14} />
            </Button>
          </div>
        </div>
      )}

      {/* Confirm dialog */}
      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleConfirmCreate}
        title="Create this rule?"
        description={`"${form?.name}" will be saved as an active rule and appear immediately in the Rules table.`}
        confirmLabel="Yes, create rule"
      />

      {/* Toast */}
      <Toast
        message="Rule created successfully! Redirecting to Rules…"
        visible={toast}
        onClose={() => setToast(false)}
      />
    </div>
  );
}
