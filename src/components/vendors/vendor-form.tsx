"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner";

import { vendorSchema } from "@/lib/validation";
import { Button } from "@/components/ui/button";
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

type VendorFormValues = z.infer<typeof vendorSchema>;

const defaultValues: VendorFormValues = {
  name: "",
  serviceType: "",
  contactName: "",
  contactEmail: "",
  status: "active",
  baaStatus: "pending",
  baaExpiresAt: "",
  riskLevel: "medium",
  systemsAccessed: "",
  lastReviewDate: new Date().toISOString().slice(0, 10),
};

export function VendorForm() {
  const form = useForm<VendorFormValues>({
    resolver: zodResolver(vendorSchema),
    defaultValues,
  });

  const handleSubmit = form.handleSubmit((values) => {
    toast.success("Vendor profile captured", {
      description: `${values.name} was added to your vendor inventory (demo mode).`,
    });
    form.reset(defaultValues);
  });

  return (
    <Form {...form}>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="grid gap-3 md:grid-cols-2">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Vendor name</FormLabel>
                <FormControl>
                  <Input placeholder="ClearPath Billing" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="serviceType"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Service type</FormLabel>
                <FormControl>
                  <Input placeholder="Revenue cycle management" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="contactName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Primary contact</FormLabel>
                <FormControl>
                  <Input placeholder="James Porter" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="contactEmail"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Contact email</FormLabel>
                <FormControl>
                  <Input placeholder="jporter@vendor.com" type="email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="baaExpiresAt"
            render={({ field }) => (
              <FormItem>
                <FormLabel>BAA expiry date</FormLabel>
                <FormControl>
                  <Input type="date" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="lastReviewDate"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Last review date</FormLabel>
                <FormControl>
                  <Input type="date" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          <FormField
            control={form.control}
            name="status"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Lifecycle status</FormLabel>
                <FormControl>
                  <select
                    value={field.value}
                    onChange={field.onChange}
                    className="h-8 w-full rounded-lg border bg-background px-2 text-sm"
                  >
                    <option value="active">Active</option>
                    <option value="pending_review">Pending review</option>
                    <option value="suspended">Suspended</option>
                  </select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="baaStatus"
            render={({ field }) => (
              <FormItem>
                <FormLabel>BAA status</FormLabel>
                <FormControl>
                  <select
                    value={field.value}
                    onChange={field.onChange}
                    className="h-8 w-full rounded-lg border bg-background px-2 text-sm"
                  >
                    <option value="signed">Signed</option>
                    <option value="pending">Pending</option>
                    <option value="expired">Expired</option>
                  </select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="riskLevel"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Risk level</FormLabel>
                <FormControl>
                  <select
                    value={field.value}
                    onChange={field.onChange}
                    className="h-8 w-full rounded-lg border bg-background px-2 text-sm"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="critical">Critical</option>
                  </select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="systemsAccessed"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Systems accessed</FormLabel>
              <FormControl>
                <Textarea
                  rows={3}
                  placeholder="PMS, claims engine, patient messaging..."
                  {...field}
                />
              </FormControl>
              <FormDescription>
                Include all systems this vendor can access directly or through integrations.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full">
          Save vendor record
        </Button>
      </form>
    </Form>
  );
}
