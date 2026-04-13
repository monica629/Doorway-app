"use client";

import { useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { pdf } from "@react-pdf/renderer";
import { FileText, WandSparkles } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { getDocumentTemplate } from "@/lib/document-templates";
import { documentGeneratorSchema } from "@/lib/validation";
import type { DocumentGeneratorValues } from "@/lib/types";
import { DocumentPdf } from "@/components/pdf/document-pdf";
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const defaults: DocumentGeneratorValues = {
  type: "security_policy",
  title: "Digital Doorways Security Policy",
  effectiveDate: new Date().toISOString().slice(0, 10),
  partyA: "Northstar Dental Group",
  partyB: "Workforce & Approved Business Associates",
  body:
    "Purpose: Protect systems, patient data, and operations. Policy: Enforce least privilege, MFA, endpoint protections, approved communication channels, and monthly access reviews across all locations. Violations trigger remediation and possible access suspension.",
};

export function DocumentGenerator() {
  const [downloading, setDownloading] = useState(false);
  const form = useForm<DocumentGeneratorValues>({
    resolver: zodResolver(documentGeneratorSchema),
    defaultValues: defaults,
  });

  const values = form.watch();
  const preview = useMemo(() => values, [values]);

  function applyTemplate(type: DocumentGeneratorValues["type"]) {
    const template = getDocumentTemplate(type);
    form.setValue("title", template.title);
    form.setValue("body", template.body);
    toast.success("Template applied", {
      description: `${template.title} is ready to customize.`,
    });
  }

  function handleSave(value: DocumentGeneratorValues) {
    toast.success(`${value.title} prepared`, {
      description: "Export as PDF or copy this content into your document library.",
    });
  }

  async function handleDownload() {
    setDownloading(true);
    try {
      const doc = (
        <DocumentPdf
          title={preview.title}
          typeLabel={preview.type.replace("_", " ")}
          effectiveDate={preview.effectiveDate}
          partyA={preview.partyA}
          partyB={preview.partyB}
          body={`${preview.body}\n\nOperational Commitments\nThis document supports practical compliance controls aligned with Digital Doorways workflows, including review cadence, accountability, and escalation paths.`}
        />
      );
      const blob = await pdf(doc).toBlob();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `${preview.type}-${preview.title.replace(/\s+/g, "-").toLowerCase()}.pdf`;
      anchor.click();
      URL.revokeObjectURL(url);
    } finally {
      setDownloading(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <Form {...form}>
        <form className="space-y-4 rounded-xl border bg-card p-4" onSubmit={form.handleSubmit(handleSave)}>
          <div className="flex items-center gap-2">
            <WandSparkles className="size-4 text-primary" />
            <h3 className="font-semibold">One-click Document Generator</h3>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Document type</FormLabel>
                  <FormControl>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="baa">Business Associate Agreement</SelectItem>
                        <SelectItem value="nda">Confidentiality / NDA</SelectItem>
                        <SelectItem value="vendor_access">Vendor Access Agreement</SelectItem>
                        <SelectItem value="security_policy">Security Policy</SelectItem>
                        <SelectItem value="ai_policy">AI Use Policy</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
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
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={() => applyTemplate(form.getValues("type"))}
          >
            Apply recommended template
          </Button>

          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Title</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="grid gap-4 md:grid-cols-2">
            <FormField
              control={form.control}
              name="partyA"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Party A</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="partyB"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Party B</FormLabel>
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
            name="body"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Editable content</FormLabel>
                <FormControl>
                  <Textarea className="min-h-44" {...field} />
                </FormControl>
                <FormDescription>
                  Add branded language, obligations, and review cadence needed by your organization.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit">Save draft document</Button>
        </form>
      </Form>

      <section className="rounded-xl border bg-card p-4">
        <h3 className="flex items-center gap-2 font-semibold">
          <FileText className="size-4 text-primary" />
          Document preview
        </h3>
        <p className="mt-1 text-xs text-muted-foreground">
          Fully editable, branded, and exportable for BAAs, NDAs, vendor access agreements, security policies, and AI policies.
        </p>
        <div className="mt-4 space-y-2 text-sm">
          <p className="font-medium">{preview.title}</p>
          <p className="text-muted-foreground">
            {preview.partyA} · {preview.partyB}
          </p>
          <p className="text-muted-foreground">Effective: {preview.effectiveDate}</p>
          <p className="rounded-lg bg-muted p-3 text-sm leading-6">{preview.body}</p>
        </div>
        <div className="mt-4">
          <Button disabled={downloading} variant="outline" onClick={handleDownload}>
            {downloading ? "Preparing PDF..." : "Download PDF"}
          </Button>
        </div>
      </section>
    </div>
  );
}
