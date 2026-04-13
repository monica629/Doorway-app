import { PlusSquare } from "lucide-react";

import { getLocations } from "@/lib/data";
import { formatDate } from "@/lib/format";
import { PageHeader } from "@/components/page-header";
import { WhyThisMatters } from "@/components/why-this-matters";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { IntegrationChecklist } from "@/components/locations/integration-checklist";

export default async function LocationsPage() {
  const locations = await getLocations();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Multi-location management"
        description="Manage location-by-location readiness and acquisition onboarding with a phased integration model."
      />

      <WhyThisMatters>
        Standardized location integration reduces security drift during growth and keeps newly acquired
        practices aligned with the same compliance expectations as established offices.
      </WhyThisMatters>

      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <CardTitle className="text-base">Location status</CardTitle>
          <Button>
            <PlusSquare className="size-4" />
            Add location
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Location</TableHead>
                <TableHead>Market</TableHead>
                <TableHead>Manager</TableHead>
                <TableHead>Opened</TableHead>
                <TableHead>Integration phase</TableHead>
                <TableHead>Compliance score</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {locations.map((location) => (
                <TableRow key={location.id}>
                  <TableCell className="font-medium">{location.name}</TableCell>
                  <TableCell>{location.market}</TableCell>
                  <TableCell>{location.manager}</TableCell>
                  <TableCell>{formatDate(location.openedAt)}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{location.integrationPhase}</Badge>
                  </TableCell>
                  <TableCell className="min-w-40">
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">{location.complianceScore}/100</p>
                      <Progress value={location.complianceScore} />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <IntegrationChecklist />
    </div>
  );
}
