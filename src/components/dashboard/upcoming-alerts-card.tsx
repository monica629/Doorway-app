import { BellRing, Clock3 } from "lucide-react";

import { formatDate } from "@/lib/format";
import type { AlertItem } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

function severityVariant(severity: AlertItem["severity"]): "default" | "destructive" | "outline" {
  if (severity === "critical") return "destructive";
  if (severity === "warning") return "default";
  return "outline";
}

export function UpcomingAlertsCard({ alerts }: { alerts: AlertItem[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BellRing className="size-5 text-primary" />
          Upcoming Alerts
        </CardTitle>
        <CardDescription>
          Keep teams ahead of expiring BAAs, overdue reviews, and unresolved exceptions.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {alerts.map((alert) => (
          <div key={alert.id} className="rounded-lg border p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-medium">{alert.title}</p>
              <Badge variant={severityVariant(alert.severity)}>{alert.severity}</Badge>
            </div>
            <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
              <Clock3 className="size-3.5" />
              Due {formatDate(alert.dueDate)} · {alert.module}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
