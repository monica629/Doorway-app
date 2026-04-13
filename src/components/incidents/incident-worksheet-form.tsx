"use client";

import { useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { incidentWorksheetSchema } from "@/lib/validation";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

type IncidentWorksheetValues = {
  title: string;
  severity: "low" | "medium" | "high" | "critical";
  discoveredAt: string;
  reporter: string;
  systemsAffected: string;
  immediateActions: string;
  phiInvolved: boolean;
  patientImpactSummary: string;
  containmentOwner: string;
  communicationPlan: string;
};

export function IncidentWorksheetForm() {
  const [output, setOutput] = useState<IncidentWorksheetValues | null>(null);
  const defaults = useMemo<IncidentWorksheetValues>(
    () => ({
      title: "Potential mailbox compromise at front desk",
      severity: "high",
      discoveredAt: new Date().toISOString().slice(0, 16),
      reporter: "Office Manager",
      systemsAffected: "Email tenant, patient reminder workflow",
      immediateActions:
        "Disabled suspicious forwarding rules, reset credentials, and forced MFA re-enrollment.",
      phiInvolved: true,
      patientImpactSummary: "Potential exposure limited to appointment reminder metadata.",
      containmentOwner: "IT Security Lead",
      communicationPlan:
        "Notify compliance lead and legal counsel. Provide status updates every 4 hours until contained.",
    }),
    [],
  );

  const form = useForm<IncidentWorksheetValues>({
    resolver: zodResolver(incidentWorksheetSchema),
    defaultValues: defaults,
  });

  const onSubmit = (values: IncidentWorksheetValues) => {
    setOutput(values);
    toast.success("Incident worksheet captured.");
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>First-step incident worksheet</CardTitle>
        <CardDescription>
          Capture the first facts and actions so your team can respond consistently and document every step.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <Form {...form}>
          <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
            <div className="grid gap-4 md:grid-cols-2">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Incident title</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="severity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Severity</FormLabel>
                    <FormControl>
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select severity" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                          <SelectItem value="critical">Critical</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <FormField
                control={form.control}
                name="discoveredAt"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Discovered at</FormLabel>
                    <FormControl>
                      <Input {...field} type="datetime-local" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="reporter"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Reporter</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="systemsAffected"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Systems affected</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="immediateActions"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Immediate actions taken</FormLabel>
                  <FormControl>
                    <Textarea {...field} rows={3} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid gap-4 md:grid-cols-2">
              <FormField
                control={form.control}
                name="patientImpactSummary"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Patient impact summary</FormLabel>
                    <FormControl>
                      <Textarea {...field} rows={3} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="communicationPlan"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Communication plan</FormLabel>
                    <FormControl>
                      <Textarea {...field} rows={3} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <FormField
                control={form.control}
                name="containmentOwner"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Containment owner</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phiInvolved"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>PHI involved?</FormLabel>
                    <FormControl>
                      <div className="flex h-8 items-center gap-2 rounded-md border px-2.5">
                        <Checkbox checked={field.value} onCheckedChange={(next) => field.onChange(Boolean(next))} />
                        <Label>Potential patient information exposure</Label>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <Button type="submit">Save worksheet snapshot</Button>
          </form>
        </Form>

        {output ? (
          <div className="rounded-lg border border-dashed bg-muted/30 p-3 text-sm">
            <p className="font-medium">Captured summary</p>
            <p className="mt-1 text-muted-foreground">
              {output.title} · {output.severity.toUpperCase()} · Owner: {output.containmentOwner}
            </p>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
