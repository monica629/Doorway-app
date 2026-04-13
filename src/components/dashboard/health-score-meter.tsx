"use client";

import { ShieldCheck } from "lucide-react";

import { Progress } from "@/components/ui/progress";

export function HealthScoreMeter({ score }: { score: number }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
          <ShieldCheck className="size-4 text-emerald-600" />
          Overall Digital Doorways Health
        </div>
        <p className="text-2xl font-semibold">{score}</p>
      </div>
      <Progress value={score} className="h-2" />
      <p className="text-xs text-muted-foreground">
        Score combines access hygiene, vendor controls, location readiness, AI governance,
        training cadence, and incident response maturity.
      </p>
    </div>
  );
}
