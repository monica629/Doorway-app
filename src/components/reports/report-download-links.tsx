"use client";

import { pdf } from "@react-pdf/renderer";
import { Download } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import type { ComplianceReportSummary, HealthDomain, VendorRecord } from "@/lib/types";
import { BaaStatusReportPdf } from "@/components/reports/baa-status-report-pdf";
import { ComplianceSummaryPdf } from "@/components/reports/compliance-summary-pdf";
import { Button } from "@/components/ui/button";

type ReportDownloadLinksProps = {
  vendors: VendorRecord[];
  report: ComplianceReportSummary;
  orgName: string;
  generatedAt: string;
  domains: HealthDomain[];
};

export function ReportDownloadLinks({
  vendors,
  report,
  orgName,
  generatedAt,
  domains,
}: ReportDownloadLinksProps) {
  const [downloading, setDownloading] = useState<"baa" | "summary" | null>(null);

  async function downloadPdf(kind: "baa" | "summary") {
    setDownloading(kind);
    try {
      const doc =
        kind === "baa" ? (
          <BaaStatusReportPdf vendors={vendors} orgName={orgName} generatedAt={generatedAt} />
        ) : (
          <ComplianceSummaryPdf
            report={report}
            orgName={orgName}
            generatedAt={generatedAt}
            domains={domains}
          />
        );

      const blob = await pdf(doc).toBlob();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download =
        kind === "baa"
          ? "digital-doorways-baa-status-report.pdf"
          : "digital-doorways-readiness-summary.pdf";
      anchor.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error(error);
      toast.error("Unable to generate report PDF right now.");
    } finally {
      setDownloading(null);
    }
  }

  return (
    <div className="flex flex-wrap gap-2">
      <Button
        size="sm"
        variant="outline"
        disabled={downloading !== null}
        onClick={() => downloadPdf("baa")}
      >
        <Download className="size-4" />
        {downloading === "baa" ? "Building BAA report..." : "Download BAA status report"}
      </Button>

      <Button
        size="sm"
        variant="outline"
        disabled={downloading !== null}
        onClick={() => downloadPdf("summary")}
      >
        <Download className="size-4" />
        {downloading === "summary" ? "Building summary..." : "Download readiness summary"}
      </Button>
    </div>
  );
}
