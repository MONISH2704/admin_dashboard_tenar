import { useState } from "react";
import { Pencil, PowerOff, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  Table,
  Badge,
  StatusPill,
  Button,
  Input,
  Select,
  Modal,
  ConfirmDialog,
  Toast,
} from "@/components/shared";
import { useRules } from "@/context/RulesContext";
import type { Rule } from "@/context/RulesContext";

const SEVERITY_OPTIONS = [
  { value: "low",      label: "Low" },
  { value: "medium",   label: "Medium" },
  { value: "high",     label: "High" },
  { value: "critical", label: "Critical" },
];

const SEVERITY_VARIANT: Record<
  Rule["severity"],
  "neutral" | "info" | "warning" | "danger"
> = {
  low:      "neutral",
  medium:   "info",
  high:     "warning",
  critical: "danger",
};

export default function Rules() {
  const navigate = useNavigate();
  const { rules, updateRule, deactivateRule } = useRules();

  // Edit modal
  const [editTarget, setEditTarget] = useState<Rule | null>(null);
  const [editForm, setEditForm] = useState<Partial<Rule>>({});

  // Deactivate confirm
  const [deactivateTarget, setDeactivateTarget] = useState<Rule | null>(null);

  // Toast
  const [toast, setToast] = useState(false);
  const [toastMsg, setToastMsg] = useState("");

  function showToast(msg: string) {
    setToastMsg(msg);
    setToast(true);
  }

  function openEdit(rule: Rule) {
    setEditTarget(rule);
    setEditForm({ ...rule });
  }

  function handleSaveEdit() {
    if (!editTarget) return;
    updateRule(editTarget.id, editForm);
    setEditTarget(null);
    showToast("Rule updated successfully.");
  }

  function handleDeactivateConfirm() {
    if (!deactivateTarget) return;
    deactivateRule(deactivateTarget.id);
    setDeactivateTarget(null);
    showToast(`"${deactivateTarget.name}" has been deactivated.`);
  }

  const headers = [
    "Name",
    "HS Codes",
    "Destination",
    "Severity",
    "Status",
    "Created",
    "Actions",
  ];

  const rows = rules.map((rule) => [
    // Name
    <span className="text-sm font-medium text-white/80">{rule.name}</span>,

    // HS Codes
    <span className="font-mono text-xs text-white/50">{rule.hsCodes}</span>,

    // Destination
    <Badge variant="info">{rule.destination}</Badge>,

    // Severity
    <Badge variant={SEVERITY_VARIANT[rule.severity]}>
      {rule.severity.charAt(0).toUpperCase() + rule.severity.slice(1)}
    </Badge>,

    // Status
    <StatusPill status={rule.status} />,

    // Created
    <span className="text-xs text-white/35">{rule.createdAt}</span>,

    // Actions
    <div className="flex items-center gap-1.5">
      <Button
        variant="ghost"
        className="px-2.5 py-1.5 text-xs"
        onClick={() => openEdit(rule)}
      >
        <Pencil size={12} />
        Edit
      </Button>
      {rule.status === "active" && (
        <Button
          variant="danger"
          className="px-2.5 py-1.5 text-xs"
          onClick={() => setDeactivateTarget(rule)}
        >
          <PowerOff size={12} />
          Deactivate
        </Button>
      )}
    </div>,
  ]);

  return (
    <div className="px-8 py-8 max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white tracking-tight">
            Rules
          </h1>
          <p className="text-sm text-white/35 mt-0.5">
            {rules.length} rule{rules.length !== 1 ? "s" : ""} registered
          </p>
        </div>
        <Button onClick={() => navigate("/admin/summarize")}>
          <Plus size={14} />
          New Rule
        </Button>
      </div>

      {/* Table card */}
      <div className="rounded-xl border border-white/[0.06] bg-[#13151e] overflow-hidden">
        <Table
          headers={headers}
          rows={rows}
          emptyMessage="No rules yet. Create one from the Summarize page."
        />
      </div>

      {/* Edit modal */}
      <Modal
        open={!!editTarget}
        onClose={() => setEditTarget(null)}
        title="Edit rule"
        footer={
          <>
            <Button variant="ghost" onClick={() => setEditTarget(null)}>
              Cancel
            </Button>
            <Button onClick={handleSaveEdit}>Save changes</Button>
          </>
        }
      >
        {editTarget && (
          <div className="space-y-4">
            <Input
              label="Rule name"
              value={editForm.name ?? ""}
              onChange={(e) =>
                setEditForm((f) => ({ ...f, name: e.target.value }))
              }
            />
            <Input
              label="HS codes"
              value={editForm.hsCodes ?? ""}
              onChange={(e) =>
                setEditForm((f) => ({ ...f, hsCodes: e.target.value }))
              }
            />
            <Input
              label="Destination"
              value={editForm.destination ?? ""}
              onChange={(e) =>
                setEditForm((f) => ({ ...f, destination: e.target.value }))
              }
            />
            <Input
              label="Required documents"
              value={editForm.docs ?? ""}
              onChange={(e) =>
                setEditForm((f) => ({ ...f, docs: e.target.value }))
              }
            />
            <Input
              label="Applicable dates"
              value={editForm.dates ?? ""}
              onChange={(e) =>
                setEditForm((f) => ({ ...f, dates: e.target.value }))
              }
            />
            <Select
              label="Severity"
              value={editForm.severity ?? "medium"}
              options={SEVERITY_OPTIONS}
              onChange={(e) =>
                setEditForm((f) => ({
                  ...f,
                  severity: e.target.value as Rule["severity"],
                }))
              }
            />
          </div>
        )}
      </Modal>

      {/* Deactivate confirm */}
      <ConfirmDialog
        open={!!deactivateTarget}
        onClose={() => setDeactivateTarget(null)}
        onConfirm={handleDeactivateConfirm}
        title="Deactivate this rule?"
        description={`"${deactivateTarget?.name}" will be set to inactive. You can re-enable it later by editing the rule.`}
        confirmLabel="Deactivate"
        danger
      />

      {/* Toast */}
      <Toast
        message={toastMsg}
        visible={toast}
        onClose={() => setToast(false)}
      />
    </div>
  );
}
