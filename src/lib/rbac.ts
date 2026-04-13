import type { AppRole } from "@/lib/types";

const roleRank: Record<AppRole, number> = {
  owner: 4,
  regional_manager: 3,
  office_manager: 2,
  it_security: 3,
};

export function roleCanAccess(userRole: AppRole, minimumRole?: AppRole) {
  if (!minimumRole) {
    return true;
  }

  return roleRank[userRole] >= roleRank[minimumRole];
}

export function roleLabel(role: AppRole) {
  const labels: Record<AppRole, string> = {
    owner: "Owner",
    regional_manager: "Regional Manager",
    office_manager: "Office Manager",
    it_security: "IT / Security",
  };

  return labels[role];
}
