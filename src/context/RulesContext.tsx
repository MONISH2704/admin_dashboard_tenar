import { createContext, useContext, useState, ReactNode } from "react";

export type RuleStatus = "active" | "inactive";

export interface Rule {
  id: string;
  name: string;
  hsCodes: string;
  destination: string;
  docs: string;
  dates: string;
  severity: "low" | "medium" | "high" | "critical";
  status: RuleStatus;
  createdAt: string;
}

interface RulesContextValue {
  rules: Rule[];
  addRule: (rule: Omit<Rule, "id" | "status" | "createdAt">) => void;
  updateRule: (id: string, patch: Partial<Rule>) => void;
  deactivateRule: (id: string) => void;
}

const RulesContext = createContext<RulesContextValue | null>(null);

const SEED: Rule[] = [
  {
    id: "seed-1",
    name: "Textile tariff block",
    hsCodes: "5208, 5209",
    destination: "EU",
    docs: "CO, Invoice",
    dates: "2024-01-01 – 2024-12-31",
    severity: "high",
    status: "active",
    createdAt: "2024-01-15",
  },
  {
    id: "seed-2",
    name: "Electronics duty relief",
    hsCodes: "8471, 8473",
    destination: "US",
    docs: "B/L, Packing List",
    dates: "2024-03-01 – 2024-09-30",
    severity: "medium",
    status: "active",
    createdAt: "2024-03-01",
  },
];

export function RulesProvider({ children }: { children: ReactNode }) {
  const [rules, setRules] = useState<Rule[]>(SEED);

  function addRule(data: Omit<Rule, "id" | "status" | "createdAt">) {
    const newRule: Rule = {
      ...data,
      id: `rule-${Date.now()}`,
      status: "active",
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setRules((prev) => [newRule, ...prev]);
  }

  function updateRule(id: string, patch: Partial<Rule>) {
    setRules((prev) =>
      prev.map((r) => (r.id === id ? { ...r, ...patch } : r))
    );
  }

  function deactivateRule(id: string) {
    setRules((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: "inactive" } : r))
    );
  }

  return (
    <RulesContext.Provider value={{ rules, addRule, updateRule, deactivateRule }}>
      {children}
    </RulesContext.Provider>
  );
}

export function useRules() {
  const ctx = useContext(RulesContext);
  if (!ctx) throw new Error("useRules must be used inside RulesProvider");
  return ctx;
}
