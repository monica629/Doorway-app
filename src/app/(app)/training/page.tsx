import { CheckCircle2, Clock4 } from "lucide-react";

import { getTrainingData } from "@/lib/data";
import { formatDate } from "@/lib/format";
import { MonthlyReviewForm } from "@/components/training/monthly-review-form";
import { PageHeader } from "@/components/page-header";
import { WhyThisMatters } from "@/components/why-this-matters";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default async function TrainingPage() {
  const data = await getTrainingData();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Training & Local Management"
        description="Track monthly manager compliance reviews and staff training completion across locations."
      />

      <WhyThisMatters>
        Staff behaviors are one of the biggest cybersecurity variables in every dental office.
        Consistent monthly reviews and training completion reduce avoidable incidents and support
        readiness for audits.
      </WhyThisMatters>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader>
            <CardTitle>Staff Training Tracker</CardTitle>
            <CardDescription>
              Monitor upcoming deadlines and completion status by employee and location.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Employee</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Training</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.records.map((record) => {
                  const completed = Boolean(record.completedAt);
                  return (
                    <TableRow key={record.id}>
                      <TableCell className="font-medium">{record.employeeName}</TableCell>
                      <TableCell>{record.role}</TableCell>
                      <TableCell>{record.location}</TableCell>
                      <TableCell>{record.assignedTraining}</TableCell>
                      <TableCell>
                        {completed ? (
                          <Badge variant="secondary" className="gap-1">
                            <CheckCircle2 className="size-3.5 text-emerald-600" />
                            Completed {formatDate(record.completedAt!)}
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="gap-1">
                            <Clock4 className="size-3.5 text-amber-600" />
                            Due {formatDate(record.dueDate)}
                          </Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <MonthlyReviewForm initial={data.monthlyReview} />
      </div>
    </div>
  );
}
