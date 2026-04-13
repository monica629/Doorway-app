"use client";

import { ShieldCheck } from "lucide-react";

import { cn } from "@/lib/utils";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

function scoreTone(score: number) {
  if (score >= 85) return "text-emerald-600";
  if (score >= 70) return "text-amber-600";
  return "text-red-600";
}

export function HealthScoreCard({ score }: { score: number }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ShieldCheck className="size-5 text-primary" />
          Digital Doorways Health Score
        </CardTitle>
        <CardDescription>
          A weighted snapshot of access, vendor, location, AI, training, and incident readiness.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-end justify-between">
          <p className={cn("text-4xl font-semibold", scoreTone(score))}>{score}</p>
          <p className="text-sm text-muted-foreground">out of 100</p>
        </div>
        <Progress value={score} className="mt-4" />
      </CardContent>
    </Card>
  );
}
