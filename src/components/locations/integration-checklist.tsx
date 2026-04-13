"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Building2, CheckCircle2, Circle, Layers3 } from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

type ChecklistTask = {
  id: string;
  label: string;
  done: boolean;
};

type ChecklistPhase = {
  id: string;
  name: string;
  description: string;
  tasks: ChecklistTask[];
};

const initialPhases: ChecklistPhase[] = [
  {
    id: "discovery",
    name: "Phase 1: Discovery & Due Diligence",
    description: "Baseline cybersecurity, vendors, contracts, and critical systems before cutover.",
    tasks: [
      { id: "d1", label: "Collect current system inventory and admin account list", done: true },
      { id: "d2", label: "Review all third-party vendors and BAA status", done: false },
      { id: "d3", label: "Document network topology and remote access paths", done: true },
    ],
  },
  {
    id: "technical",
    name: "Phase 2: Technical Integration",
    description: "Standardize identity, endpoint controls, and monitoring with enterprise policies.",
    tasks: [
      { id: "t1", label: "Migrate identities to centralized SSO and enforce MFA", done: false },
      { id: "t2", label: "Apply endpoint security baseline and MDM policies", done: false },
      { id: "t3", label: "Enable log forwarding to central SIEM/monitoring", done: true },
    ],
  },
  {
    id: "training",
    name: "Phase 3: Training & Local Adoption",
    description: "Ensure local managers and staff follow new workflows and reporting procedures.",
    tasks: [
      { id: "tr1", label: "Run manager onboarding for monthly review process", done: true },
      { id: "tr2", label: "Deliver phishing and secure messaging refresher", done: false },
      { id: "tr3", label: "Update incident reporting contacts and escalation map", done: true },
    ],
  },
  {
    id: "stabilization",
    name: "Phase 4: Stabilization & Continuous Monitoring",
    description: "Track exceptions, complete remediation, and confirm sustained compliance readiness.",
    tasks: [
      { id: "s1", label: "Close high-risk exceptions from integration period", done: false },
      { id: "s2", label: "Validate BAA renewals for active local vendors", done: false },
      { id: "s3", label: "Publish first 60-day location cybersecurity summary", done: false },
    ],
  },
];

export function IntegrationChecklist() {
  const [phases, setPhases] = useState(initialPhases);

  const completion = useMemo(() => {
    const total = phases.flatMap((phase) => phase.tasks).length;
    const done = phases.flatMap((phase) => phase.tasks).filter((task) => task.done).length;
    return Math.round((done / total) * 100);
  }, [phases]);

  function toggleTask(phaseId: string, taskId: string) {
    setPhases((prev) =>
      prev.map((phase) =>
        phase.id === phaseId
          ? {
              ...phase,
              tasks: phase.tasks.map((task) =>
                task.id === taskId ? { ...task, done: !task.done } : task,
              ),
            }
          : phase,
      ),
    );
  }

  function saveChecklist() {
    toast.success("Integration checklist saved.");
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Layers3 className="size-5 text-primary" />
          New Location / Acquisition Integration Checklist
        </CardTitle>
        <CardDescription>
          Track detailed phased integration tasks from discovery through stabilization.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="rounded-lg border bg-muted/30 p-3">
          <div className="flex items-center justify-between text-sm">
            <p className="inline-flex items-center gap-2 font-medium">
              <Building2 className="size-4 text-primary" />
              Integration Progress
            </p>
            <p className="font-semibold">{completion}% complete</p>
          </div>
        </div>

        <div className="space-y-4">
          {phases.map((phase) => (
            <div key={phase.id} className="rounded-lg border p-4">
              <h3 className="font-semibold">{phase.name}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{phase.description}</p>
              <div className="mt-3 space-y-2">
                {phase.tasks.map((task) => (
                  <div key={task.id} className="flex items-center gap-3 rounded-md px-2 py-1">
                    <Checkbox
                      checked={task.done}
                      onCheckedChange={() => toggleTask(phase.id, task.id)}
                    />
                    <Label className="text-sm font-normal">{task.label}</Label>
                    {task.done ? (
                      <CheckCircle2 className="ml-auto size-4 text-emerald-600" />
                    ) : (
                      <Circle className="ml-auto size-4 text-muted-foreground" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-end">
          <button
            type="button"
            onClick={saveChecklist}
            className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground transition hover:opacity-90"
          >
            Save checklist state
          </button>
        </div>
      </CardContent>
    </Card>
  );
}
