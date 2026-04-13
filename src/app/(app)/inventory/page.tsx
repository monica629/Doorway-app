import { Building2 } from "lucide-react";

import { getDoorwayInventory } from "@/lib/data";
import { formatDate, riskBadgeClass } from "@/lib/format";
import { DoorwayForm } from "@/components/inventory/doorway-form";
import { PageHeader } from "@/components/page-header";
import { WhyThisMatters } from "@/components/why-this-matters";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default async function InventoryPage() {
  const inventory = await getDoorwayInventory();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Digital Doorways Inventory"
        description="Catalog every real-world entry point where cybersecurity and compliance risk enters your dental operations."
      />

      <WhyThisMatters>
        Inventory discipline makes ownership visible. When every doorway has a clear owner,
        review date, and status, your teams can fix risk before it becomes patient, legal, or
        operational disruption.
      </WhyThisMatters>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="size-5 text-primary" />
            Inventory register
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead>Risk</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last review</TableHead>
                <TableHead>Next review</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {inventory.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.name}</TableCell>
                  <TableCell className="capitalize">{item.category}</TableCell>
                  <TableCell>{item.owner}</TableCell>
                  <TableCell>
                    <Badge className={riskBadgeClass(item.riskLevel)} variant="outline">
                      {item.riskLevel}
                    </Badge>
                  </TableCell>
                  <TableCell className="capitalize">{item.status.replace("_", " ")}</TableCell>
                  <TableCell>{formatDate(item.lastReviewDate)}</TableCell>
                  <TableCell>{formatDate(item.nextReviewDate)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Add or update doorway</CardTitle>
        </CardHeader>
        <CardContent>
          <DoorwayForm />
        </CardContent>
      </Card>
    </div>
  );
}
