"use client";

import { pdf } from "@react-pdf/renderer";
import { Download } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import type { ComplianceReportSummary, HealthDomain } from "@/lib/types";
import { ExecutiveReportPdf } from "@/components/reports/executive-report-pdf";
import { Button } from "@/components/ui/button";

type ExecutiveReportDownloadProps = {
  report: ComplianceReportSummary;
  healthDomains: HealthDomain[];
};

export function ExecutiveReportDownload({ report, healthDomains }: ExecutiveReportDownloadProps) {
  const [downloading, setDownloading] = useState(false);

  async function handleDownload() {
    setDownloading(true);
    try {
      const blob = await pdf(
        <ExecutiveReportPdf report={report} healthDomains={healthDomains} />,
      ).toBlob();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `executive-report-${report.periodLabel.replace(/\s+/g, "-").toLowerCase()}.pdf`;
      anchor.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error(error);
      toast.error("Unable to generate executive report PDF.");
    } finally {
      setDownloading(false);
    }
  }

  return (
    <Button size="sm" variant="outline" disabled={downloading} onClick={handleDownload}>
      <Download className="size-4" />
      {downloading ? "Generating..." : "Download PDF"}
    </Button>
  );
}
