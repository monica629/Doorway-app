import type { OrganizationRole } from "@/types/auth";

export const rolePriority: Record<OrganizationRole, number> = {
  owner: 5,
  admin: 4,
  manager: 3,
  analyst: 2,
  member: 1,
};

export type AppModule =
  | "dashboard"
  | "vendor-management"
  | "document-generator"
  | "access-management"
  | "multi-location"
  | "ai-governance"
  | "incident-response";

const moduleAccess: Record<AppModule, OrganizationRole> = {
  dashboard: "member",
  "vendor-management": "manager",
  "document-generator": "analyst",
  "access-management": "admin",
  "multi-location": "manager",
  "ai-governance": "analyst",
  "incident-response": "manager",
};

export function hasRequiredRole(
  role: OrganizationRole | null | undefined,
  requiredRole: OrganizationRole,
) {
  if (!role) {
    return false;
  }

  return rolePriority[role] >= rolePriority[requiredRole];
}

export function canAccessModule(
  role: OrganizationRole | null | undefined,
  module: AppModule,
) {
  return hasRequiredRole(role, moduleAccess[module]);
}

export function getRequiredRoleForModule(module: AppModule) {
  return moduleAccess[module];
}
