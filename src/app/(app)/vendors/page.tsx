import { AlertTriangle, FileBadge2, ShieldCheck } from "lucide-react";

import { getVendors } from "@/lib/data";
import { BaaGenerator } from "@/components/vendors/baa-generator";
import { VendorForm } from "@/components/vendors/vendor-form";
import { VendorTable } from "@/components/vendors/vendor-table";
import { PageHeader } from "@/components/page-header";
import { WhyThisMatters } from "@/components/why-this-matters";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function VendorsPage() {
  const vendors = await getVendors();
  const expiringSoon = vendors.filter((vendor) => {
    const daysUntilExpiry =
      (new Date(vendor.baaExpiresAt).getTime() - Date.now()) / (1000 * 60 * 60 * 24);
    return daysUntilExpiry <= 30;
  }).length;
  const expired = vendors.filter((vendor) => vendor.baaStatus === "expired").length;
  const signed = vendors.filter((vendor) => vendor.baaStatus === "signed").length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Vendor & Outsourcing Management"
        description="Track vendor risk, BAA status, and operational accountability across your entire dental organization."
      />

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Signed BAAs</CardTitle>
          </CardHeader>
          <CardContent className="flex items-end justify-between">
            <p className="text-3xl font-semibold">{signed}</p>
            <ShieldCheck className="size-5 text-emerald-600" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Expiring ≤ 30 days</CardTitle>
          </CardHeader>
          <CardContent className="flex items-end justify-between">
            <p className="text-3xl font-semibold">{expiringSoon}</p>
            <FileBadge2 className="size-5 text-amber-600" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Expired BAAs</CardTitle>
          </CardHeader>
          <CardContent className="flex items-end justify-between">
            <p className="text-3xl font-semibold">{expired}</p>
            <AlertTriangle className="size-5 text-red-600" />
          </CardContent>
        </Card>
      </div>

      <VendorTable vendors={vendors} />
      <VendorForm />
      <BaaGenerator coveredEntity="Northstar Dental Group" />

      <WhyThisMatters>
        Vendor and outsourcing relationships are one of the most common pathways for privacy and
        security exposure in dental organizations. A strong BAA workflow protects patient data,
        improves audit readiness, and clarifies shared accountability.
      </WhyThisMatters>
    </div>
  );
}
