import { CheckCircle2, ShieldAlert, Sparkles, XCircle } from "lucide-react";

import { getAIGovernanceData } from "@/lib/data";
import { formatDate, riskBadgeClass } from "@/lib/format";
import { PageHeader } from "@/components/page-header";
import { WhyThisMatters } from "@/components/why-this-matters";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const approvedTools = [
  "Canva AI Copy (no PHI)",
  "Microsoft Copilot with enterprise tenant controls",
  "Meeting summary assistant with signed BAA",
];

const prohibitedTools = [
  "Public AI chat for patient-specific data",
  "Unmanaged browser extensions using generative AI",
  "Any AI service without legal and security review",
];

export default async function AIGovernancePage() {
  const requests = await getAIGovernanceData();

  return (
    <div className="space-y-6">
      <PageHeader
        title="AI Governance"
        description="Define safe AI usage, route requests through approvals, and prevent unauthorized PHI exposure."
      />

      <WhyThisMatters>
        AI tools can create value quickly, but unmanaged usage introduces legal and patient trust risks.
        A lightweight, visible approval process keeps innovation safe and practical.
      </WhyThisMatters>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <CheckCircle2 className="size-4 text-emerald-600" />
              Approved AI Tools
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            {approvedTools.map((tool) => (
              <div key={tool} className="rounded-lg border bg-emerald-50/50 px-3 py-2 text-emerald-800">
                {tool}
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <XCircle className="size-4 text-red-600" />
              Prohibited AI Tools
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            {prohibitedTools.map((tool) => (
              <div key={tool} className="rounded-lg border bg-red-50/50 px-3 py-2 text-red-800">
                {tool}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="size-5 text-primary" />
            AI Usage Approval Workflow
          </CardTitle>
          <CardDescription>
            Prioritize requests with PHI exposure and ensure each tool has a documented risk
            assessment.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tool</TableHead>
                <TableHead>Requester</TableHead>
                <TableHead>Use Case</TableHead>
                <TableHead>PHI Exposure</TableHead>
                <TableHead>Risk</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {requests.map((request) => (
                <TableRow key={request.id}>
                  <TableCell className="font-medium">{request.toolName}</TableCell>
                  <TableCell>{request.requestedBy}</TableCell>
                  <TableCell className="max-w-sm whitespace-normal">{request.useCase}</TableCell>
                  <TableCell>
                    {request.phiExposure ? (
                      <Badge variant="destructive">PHI involved</Badge>
                    ) : (
                      <Badge variant="outline">No PHI</Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${riskBadgeClass(request.riskLevel)}`}
                    >
                      {request.riskLevel}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge variant={request.status === "approved" ? "secondary" : "outline"}>
                      {request.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="mt-3 inline-flex items-center gap-2 text-xs text-muted-foreground">
            <ShieldAlert className="size-3.5" />
            Last workflow refresh: {formatDate(new Date().toISOString())}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
