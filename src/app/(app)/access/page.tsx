import { CheckCircle2, ShieldAlert, UserPlus } from "lucide-react";

import { getAccessData } from "@/lib/data";
import { formatDate } from "@/lib/format";
import { PageHeader } from "@/components/page-header";
import { WhyThisMatters } from "@/components/why-this-matters";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default async function AccessPage() {
  const { reviews, workflows } = await getAccessData();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Access & Identity Management"
        description="Review user access, monitor onboarding/offboarding, and catch shared-account risks."
      />

      <WhyThisMatters>
        Most preventable incidents in dental organizations involve identity hygiene failures:
        stale access, shared logins, or delayed offboarding.
      </WhyThisMatters>

      <Card>
        <CardHeader>
          <CardTitle>User access review</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Team member</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Systems</TableHead>
                <TableHead>MFA</TableHead>
                <TableHead>Shared account</TableHead>
                <TableHead>Last review</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reviews.map((review) => (
                <TableRow key={review.id}>
                  <TableCell>
                    <p className="font-medium">{review.employeeName}</p>
                    <p className="text-xs text-muted-foreground">{review.role}</p>
                  </TableCell>
                  <TableCell>{review.location}</TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {review.systems.map((system) => (
                        <Badge key={system} variant="outline">
                          {system}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>
                    {review.mfaEnabled ? (
                      <Badge variant="outline" className="text-emerald-700">
                        Enabled
                      </Badge>
                    ) : (
                      <Badge variant="destructive">Missing</Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    {review.sharedAccountFlag ? (
                      <Badge variant="destructive">Flagged</Badge>
                    ) : (
                      <Badge variant="outline">None</Badge>
                    )}
                  </TableCell>
                  <TableCell>{formatDate(review.lastReviewDate)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Onboarding / offboarding tracker</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2">
          {workflows.map((workflow) => (
            <div key={workflow.id} className="rounded-lg border bg-background p-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium">{workflow.employeeName}</p>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">
                    {workflow.type}
                  </p>
                </div>
                <Badge variant={workflow.status === "complete" ? "outline" : "default"}>
                  {workflow.status.replace("_", " ")}
                </Badge>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                Owner: {workflow.owner} · Due: {formatDate(workflow.dueDate)}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm">
              <ShieldAlert className="size-4 text-amber-600" />
              Shared account alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">
              {reviews.filter((item) => item.sharedAccountFlag).length}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Accounts requiring owner assignment and elimination plan.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm">
              <UserPlus className="size-4 text-primary" />
              Active workflows
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">
              {workflows.filter((item) => item.status !== "complete").length}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Employees still in onboarding/offboarding process.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="size-4 text-emerald-600" />
              MFA coverage
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">
              {Math.round((reviews.filter((item) => item.mfaEnabled).length / reviews.length) * 100)}%
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Workforce users with multi-factor authentication enabled.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
