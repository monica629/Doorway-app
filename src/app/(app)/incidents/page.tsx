import { ShieldAlert, TimerReset } from "lucide-react";

import { getIncidentData } from "@/lib/data";
import { formatDate } from "@/lib/format";
import { PageHeader } from "@/components/page-header";
import { WhyThisMatters } from "@/components/why-this-matters";
import { IncidentWorksheetForm } from "@/components/incidents/incident-worksheet-form";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

function severityVariant(severity: "low" | "medium" | "high" | "critical") {
  switch (severity) {
    case "critical":
      return "destructive" as const;
    case "high":
      return "default" as const;
    case "medium":
      return "secondary" as const;
    default:
      return "outline" as const;
  }
}

export default async function IncidentsPage() {
  const { incidents, timeline } = await getIncidentData();
  const selected = incidents[0];
  const selectedTimeline = timeline.filter((event) => event.incidentId === selected?.id);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Incident Response"
        title="First-Step Incident Worksheet and log"
        description="Capture facts quickly, coordinate containment, and preserve a timeline your leadership and legal team can trust."
      />

      <WhyThisMatters>
        Most response breakdowns happen in the first 60 minutes. Structured intake reduces legal exposure
        and speeds containment.
      </WhyThisMatters>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Incident log</CardTitle>
            <CardDescription>Open, contained, and closed incidents across your group.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {incidents.map((incident) => (
              <div key={incident.id} className="rounded-lg border bg-background p-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-medium">{incident.title}</p>
                  <Badge variant={severityVariant(incident.severity)}>{incident.severity}</Badge>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  Discovered {formatDate(incident.discoveredAt)} · Status: {incident.status}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{incident.summary}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TimerReset className="size-4 text-primary" />
              Incident timeline
            </CardTitle>
            <CardDescription>Chronological chain of actions for the selected incident.</CardDescription>
          </CardHeader>
          <CardContent>
            {selected ? (
              <div className="space-y-3">
                <p className="text-sm font-medium">{selected.title}</p>
                <Separator />
                {selectedTimeline.map((event) => (
                  <div key={event.id} className="rounded-lg border p-3">
                    <p className="text-xs text-muted-foreground">
                      {formatDate(event.timestamp)} · {event.actor}
                    </p>
                    <p className="mt-1 text-sm">{event.note}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
                <ShieldAlert className="mx-auto mb-2 size-5" />
                No incidents logged yet.
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <IncidentWorksheetForm />
    </div>
  );
}
