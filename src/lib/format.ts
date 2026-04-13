import { format } from "date-fns";

import type { AppRole, RiskLevel } from "@/lib/types";

export function formatDate(value: string) {
  return format(new Date(value), "MMM d, yyyy");
}

export function riskBadgeClass(risk: RiskLevel) {
  switch (risk) {
    case "critical":
      return "bg-red-100 text-red-700";
    case "high":
      return "bg-orange-100 text-orange-700";
    case "medium":
      return "bg-amber-100 text-amber-700";
    default:
      return "bg-emerald-100 text-emerald-700";
  }
}

export function roleLabel(role: AppRole) {
  switch (role) {
    case "owner":
      return "Owner";
    case "regional_manager":
      return "Regional Manager";
    case "office_manager":
      return "Office Manager";
    case "it_security":
      return "IT / Security";
  }
}
