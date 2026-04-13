"use client";

import { AlertTriangle, CheckCircle2 } from "lucide-react";

import type { HealthDomain } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export function StatusCardGrid({ domains }: { domains: HealthDomain[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {domains.map((domain) => {
        const healthy = domain.score >= 75;
        return (
          <Card key={domain.key}>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center justify-between text-sm">
                <span>{domain.label}</span>
                {healthy ? (
                  <CheckCircle2 className="size-4 text-emerald-600" />
                ) : (
                  <AlertTriangle className="size-4 text-amber-600" />
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center justify-between">
                <p className="text-2xl font-semibold">{domain.score}</p>
                <p className={cn("text-xs", healthy ? "text-emerald-700" : "text-amber-700")}>
                  {healthy ? "On track" : "Needs attention"}
                </p>
              </div>
              <Progress value={domain.score} />
              <p className="text-xs text-muted-foreground">{domain.description}</p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
