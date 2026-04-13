export const ORGANIZATION_ROLES = [
  "owner",
  "admin",
  "manager",
  "analyst",
  "member",
] as const;

export type OrganizationRole = (typeof ORGANIZATION_ROLES)[number];

export interface Organization {
  id: string;
  name: string;
  slug: string | null;
}

export interface OrganizationMembership {
  organizationId: string;
  role: OrganizationRole;
  organization: Organization;
}

export interface AuthenticatedUser {
  id: string;
  email: string;
  fullName: string;
}

export interface UserContext {
  user: AuthenticatedUser;
  memberships: OrganizationMembership[];
  activeMembership: OrganizationMembership | null;
}
