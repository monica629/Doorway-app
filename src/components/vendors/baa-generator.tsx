"use client";

import { pdf } from "@react-pdf/renderer";
import { zodResolver } from "@hookform/resolvers/zod";
import { Download, FileText, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { formatDate } from "@/lib/format";
import { baaGeneratorSchema } from "@/lib/validation";
import type { BaaGeneratorValues } from "@/lib/types";
import { DocumentPdf } from "@/components/pdf/document-pdf";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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

const baaTemplate = `
BUSINESS ASSOCIATE AGREEMENT

This Business Associate Agreement ("Agreement") is entered into effective {{effectiveDate}} between {{coveredEntity}} ("Covered Entity") and {{vendorName}} ("Business Associate").

1. Purpose
Business Associate will perform the following services on behalf of Covered Entity:
{{servicesDescription}}

2. HIPAA Compliance
Business Associate agrees to comply with HIPAA Privacy, Security, and Breach Notification Rules and only use PHI as permitted by this Agreement.

3. Safeguards
Business Associate will implement administrative, technical, and physical safeguards appropriate to protect PHI and maintain written security policies and incident response procedures.

4. Breach Notification
Business Associate shall notify Covered Entity without unreasonable delay and no later than {{breachWindowHours}} hours after discovering a breach of unsecured PHI.

5. Subcontractors
Business Associate shall require any subcontractor with PHI access to execute written agreements with protections equivalent to this Agreement.

6. Term and Termination
This Agreement remains in effect for {{termYears}} year(s), unless terminated earlier for cause. Upon termination, PHI will be returned or securely destroyed where feasible.

7. Jurisdiction
This Agreement is governed by the laws of {{jurisdiction}} and applicable federal law.

8. Security Contact
Primary security contact for this agreement: {{securityContact}}

{{customClauses}}
`;

function renderBaaBody(values: BaaGeneratorValues) {
  return baaTemplate
    .replace("{{effectiveDate}}", formatDate(values.effectiveDate))
    .replaceAll("{{coveredEntity}}", values.coveredEntity)
    .replaceAll("{{vendorName}}", values.vendorName)
    .replace("{{servicesDescription}}", values.servicesDescription)
    .replace("{{breachWindowHours}}", String(values.breachWindowHours))
    .replace("{{termYears}}", String(values.termYears))
    .replace("{{jurisdiction}}", values.jurisdiction)
    .replace("{{securityContact}}", values.securityContact)
    .replace("{{customClauses}}", values.customClauses?.trim() || "");
}

export function BaaGenerator({ coveredEntity }: { coveredEntity: string }) {
  const [downloading, setDownloading] = useState(false);

  const form = useForm<BaaGeneratorValues>({
    resolver: zodResolver(baaGeneratorSchema),
    defaultValues: {
      effectiveDate: new Date().toISOString().split("T")[0],
      coveredEntity,
      vendorName: "",
      servicesDescription:
        "Business Associate provides operational, technical, and/or administrative services that require access to PHI for payment, treatment support, and healthcare operations.",
      termYears: 2,
      jurisdiction: "Texas",
      securityContact: "",
      breachWindowHours: 48,
      customClauses:
        "Business Associate will support Covered Entity audits with reasonable notice and maintain cyber liability coverage aligned to risk level.",
    },
  });

  const values = form.watch();
  const renderedBody = useMemo(() => {
    return renderBaaBody(values as BaaGeneratorValues);
  }, [values]);

  async function onDownload() {
    const valid = await form.trigger();
    if (!valid) {
      toast.error("Please complete required BAA fields first.");
      return;
    }

    setDownloading(true);
    try {
      const doc = (
        <DocumentPdf
          title={`Business Associate Agreement - ${values.vendorName}`}
          typeLabel="Business Associate Agreement"
          effectiveDate={values.effectiveDate}
          partyA={values.coveredEntity}
          partyB={values.vendorName}
          body={renderedBody}
        />
      );

      const blob = await pdf(doc).toBlob();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `BAA-${values.vendorName || "vendor"}-${values.effectiveDate}.pdf`;
      anchor.click();
      URL.revokeObjectURL(url);
      toast.success("BAA PDF downloaded.");
    } catch (error) {
      console.error(error);
      toast.error("Failed to generate BAA PDF.");
    } finally {
      setDownloading(false);
    }
  }

  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="size-5 text-primary" />
            BAA Generator
          </CardTitle>
          <CardDescription>
            Create a professional dental-specific Business Associate Agreement with editable
            clauses, then export as PDF.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="effectiveDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Effective date</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="jurisdiction"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Jurisdiction</FormLabel>
                      <FormControl>
                        <Input placeholder="State" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="coveredEntity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Covered entity (dental organization)</FormLabel>
                    <FormControl>
                      <Input placeholder="Northstar Dental Group" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="vendorName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Business associate name</FormLabel>
                    <FormControl>
                      <Input placeholder="Vendor legal name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="servicesDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Services description</FormLabel>
                    <FormControl>
                      <Textarea rows={4} {...field} />
                    </FormControl>
                    <FormDescription>
                      Describe exactly how this vendor supports clinical or operational workflows.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid gap-4 md:grid-cols-3">
                <FormField
                  control={form.control}
                  name="termYears"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Term (years)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min={1}
                          max={10}
                          value={field.value}
                          onChange={(event) => field.onChange(Number(event.target.value))}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="breachWindowHours"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Breach notice SLA (hours)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min={1}
                          max={168}
                          value={field.value}
                          onChange={(event) => field.onChange(Number(event.target.value))}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="securityContact"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Security contact</FormLabel>
                      <FormControl>
                        <Input placeholder="Name + title/email" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="customClauses"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Custom clauses</FormLabel>
                    <FormControl>
                      <Textarea rows={4} {...field} />
                    </FormControl>
                    <FormDescription>
                      Add legal language for cyber insurance, indemnification, audit rights, or
                      data return requirements.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="button" onClick={onDownload} disabled={downloading}>
                <Download className="size-4" />
                {downloading ? "Generating PDF..." : "Download BAA PDF"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="size-5 text-primary" />
            Live BAA preview
          </CardTitle>
          <CardDescription>
            Review the generated legal text before exporting and sharing with vendors.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <pre className="max-h-[720px] overflow-auto whitespace-pre-wrap rounded-lg border bg-muted/40 p-4 text-xs leading-relaxed">
            {renderedBody}
          </pre>
        </CardContent>
      </Card>
    </div>
  );
}
