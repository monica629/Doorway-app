"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";

import { formatDate, riskBadgeClass } from "@/lib/format";
import type { VendorRecord } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type VendorTableProps = {
  vendors: VendorRecord[];
  query?: string;
  statusFilter?: "all" | VendorRecord["status"];
  riskFilter?: "all" | VendorRecord["riskLevel"];
  onQueryChange?: (value: string) => void;
  onStatusFilterChange?: (value: "all" | VendorRecord["status"]) => void;
  onRiskFilterChange?: (value: "all" | VendorRecord["riskLevel"]) => void;
};

const statusTone: Record<VendorRecord["status"], "default" | "outline" | "secondary"> = {
  active: "secondary",
  pending_review: "default",
  suspended: "outline",
};

const baaTone: Record<VendorRecord["baaStatus"], "secondary" | "default" | "destructive"> = {
  signed: "secondary",
  pending: "default",
  expired: "destructive",
};

export function VendorTable({
  vendors,
  query,
  statusFilter,
  riskFilter,
  onQueryChange,
  onStatusFilterChange,
  onRiskFilterChange,
}: VendorTableProps) {
  const [localQuery, setLocalQuery] = useState("");
  const [localStatusFilter, setLocalStatusFilter] =
    useState<"all" | VendorRecord["status"]>("all");
  const [localRiskFilter, setLocalRiskFilter] =
    useState<"all" | VendorRecord["riskLevel"]>("all");

  const effectiveQuery = query ?? localQuery;
  const effectiveStatusFilter = statusFilter ?? localStatusFilter;
  const effectiveRiskFilter = riskFilter ?? localRiskFilter;

  const filteredVendors = useMemo(() => {
    return vendors.filter((vendor) => {
      const q = effectiveQuery.trim().toLowerCase();
      const matchesQuery =
        q.length === 0 ||
        vendor.name.toLowerCase().includes(q) ||
        vendor.contactName.toLowerCase().includes(q) ||
        vendor.contactEmail.toLowerCase().includes(q) ||
        vendor.serviceType.toLowerCase().includes(q);

      const matchesStatus =
        effectiveStatusFilter === "all" || vendor.status === effectiveStatusFilter;
      const matchesRisk =
        effectiveRiskFilter === "all" || vendor.riskLevel === effectiveRiskFilter;

      return matchesQuery && matchesStatus && matchesRisk;
    });
  }, [vendors, effectiveQuery, effectiveStatusFilter, effectiveRiskFilter]);

  function handleQueryChange(value: string) {
    onQueryChange?.(value);
    if (!onQueryChange) {
      setLocalQuery(value);
    }
  }

  function handleStatusChange(value: "all" | VendorRecord["status"]) {
    onStatusFilterChange?.(value);
    if (!onStatusFilterChange) {
      setLocalStatusFilter(value);
    }
  }

  function handleRiskChange(value: "all" | VendorRecord["riskLevel"]) {
    onRiskFilterChange?.(value);
    if (!onRiskFilterChange) {
      setLocalRiskFilter(value);
    }
  }

  return (
    <div className="space-y-3">
      <div className="grid gap-2 md:grid-cols-[1fr_180px_180px]">
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 size-4 text-muted-foreground" />
          <Input
            value={effectiveQuery}
            onChange={(event) => handleQueryChange(event.target.value)}
            placeholder="Search vendor, contact, or service..."
            className="pl-8"
          />
        </div>
        <select
          value={effectiveStatusFilter}
          onChange={(event) => handleStatusChange(event.target.value as "all" | VendorRecord["status"])}
          className="h-8 rounded-lg border bg-background px-2 text-sm"
        >
          <option value="all">All statuses</option>
          <option value="active">Active</option>
          <option value="pending_review">Pending review</option>
          <option value="suspended">Suspended</option>
        </select>
        <select
          value={effectiveRiskFilter}
          onChange={(event) => handleRiskChange(event.target.value as "all" | VendorRecord["riskLevel"])}
          className="h-8 rounded-lg border bg-background px-2 text-sm"
        >
          <option value="all">All risk levels</option>
          <option value="low">Low risk</option>
          <option value="medium">Medium risk</option>
          <option value="high">High risk</option>
          <option value="critical">Critical risk</option>
        </select>
      </div>

      <div className="rounded-lg border bg-background">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Vendor</TableHead>
              <TableHead>Service</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>BAA</TableHead>
              <TableHead>Risk</TableHead>
              <TableHead>Next action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredVendors.map((vendor) => (
              <TableRow key={vendor.id}>
                <TableCell className="font-medium">{vendor.name}</TableCell>
                <TableCell>{vendor.serviceType}</TableCell>
                <TableCell>
                  <div>
                    <p className="text-sm">{vendor.contactName}</p>
                    <p className="text-xs text-muted-foreground">{vendor.contactEmail}</p>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={statusTone[vendor.status]}>
                    {vendor.status.replace("_", " ")}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="space-y-1">
                    <Badge variant={baaTone[vendor.baaStatus]}>{vendor.baaStatus}</Badge>
                    <p className="text-xs text-muted-foreground">
                      Expires {formatDate(vendor.baaExpiresAt)}
                    </p>
                  </div>
                </TableCell>
                <TableCell>
                  <span
                    className={`inline-flex rounded-full px-2 py-1 text-xs font-medium ${riskBadgeClass(vendor.riskLevel)}`}
                  >
                    {vendor.riskLevel}
                  </span>
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">
                  Review due {formatDate(vendor.lastReviewDate)}
                </TableCell>
              </TableRow>
            ))}
            {filteredVendors.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center text-sm text-muted-foreground">
                  No vendors match the current filters.
                </TableCell>
              </TableRow>
            ) : null}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
