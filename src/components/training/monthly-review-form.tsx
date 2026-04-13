"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { monthlyReviewSchema } from "@/lib/validation";
import type { MonthlyReviewChecklist } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type MonthlyReviewFormValues = z.infer<typeof monthlyReviewSchema>;

const defaultChecks: MonthlyReviewChecklist["checks"] = [
  { label: "Verified user account roster with HR changes", complete: false },
  { label: "Reviewed shared account exceptions", complete: false },
  { label: "Validated BAAs for active vendors at this location", complete: false },
  { label: "Confirmed incident response contacts are up to date", complete: false },
];

type MonthlyReviewFormProps = {
  initial: MonthlyReviewChecklist;
};

export function MonthlyReviewForm({ initial }: MonthlyReviewFormProps) {
  const form = useForm<MonthlyReviewFormValues>({
    resolver: zodResolver(monthlyReviewSchema),
    defaultValues: {
      manager: initial.manager,
      location: initial.location,
      month: initial.month,
      rosterReviewed: initial.checks[0]?.complete ?? false,
      sharedAccountsReviewed: initial.checks[1]?.complete ?? false,
      vendorBaaReviewed: initial.checks[2]?.complete ?? false,
      incidentContactsReviewed: initial.checks[3]?.complete ?? false,
      notes: initial.notes ?? "",
    },
  });

  const onSubmit = (values: MonthlyReviewFormValues) => {
    const checks = defaultChecks.map((check, index) => ({
      ...check,
      complete:
        index === 0
          ? values.rosterReviewed
          : index === 1
            ? values.sharedAccountsReviewed
            : index === 2
              ? values.vendorBaaReviewed
              : values.incidentContactsReviewed,
    }));

    const completeCount = checks.filter((check) => check.complete).length;
    toast.success("Monthly review captured", {
      description: `${completeCount} of ${checks.length} checklist controls marked complete.`,
    });
  };

  return (
    <Form {...form}>
      <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
        <div className="grid gap-4 md:grid-cols-3">
          <FormField
            control={form.control}
            name="manager"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Manager</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="location"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Location</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="month"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Review month</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="rounded-lg border p-4">
          <p className="text-sm font-medium">Checklist controls</p>
          <p className="text-xs text-muted-foreground">
            Each checked control strengthens local accountability and keeps risks from slipping
            through the cracks.
          </p>
          <div className="mt-4 space-y-3">
            <FormField
              control={form.control}
              name="rosterReviewed"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center gap-3 space-y-0">
                  <FormControl>
                    <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                  <FormLabel>{defaultChecks[0].label}</FormLabel>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="sharedAccountsReviewed"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center gap-3 space-y-0">
                  <FormControl>
                    <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                  <FormLabel>{defaultChecks[1].label}</FormLabel>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="vendorBaaReviewed"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center gap-3 space-y-0">
                  <FormControl>
                    <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                  <FormLabel>{defaultChecks[2].label}</FormLabel>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="incidentContactsReviewed"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center gap-3 space-y-0">
                  <FormControl>
                    <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                  <FormLabel>{defaultChecks[3].label}</FormLabel>
                </FormItem>
              )}
            />
          </div>
        </div>

        <FormField
          control={form.control}
          name="notes"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Manager notes</FormLabel>
              <FormControl>
                <Textarea
                  {...field}
                  rows={4}
                  placeholder="Document local exceptions, escalations, and follow-up actions."
                />
              </FormControl>
              <FormDescription>
                Notes become auditable context for regional and executive review.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit">Save monthly review</Button>
      </form>
    </Form>
  );
}
