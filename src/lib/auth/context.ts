import { cookies } from "next/headers";
import { cache } from "react";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  ORGANIZATION_ROLES,
  type Organization,
  type OrganizationMembership,
  type OrganizationRole,
  type UserContext,
} from "@/types/auth";

const ORG_MEMBERS_TABLE = "organization_members";
const ORGS_TABLE = "organizations";
const ACTIVE_ORG_COOKIE = "dd_active_org";

const defaultRole: OrganizationRole = "member";

function toSafeRole(role: string | null): OrganizationRole {
  if (role && ORGANIZATION_ROLES.includes(role as OrganizationRole)) {
    return role as OrganizationRole;
  }

  return defaultRole;
}

export const getUserContext = cache(async (): Promise<UserContext | null> => {
  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user?.id || !user.email) {
    return null;
  }

  const membershipsResult = await supabase
    .from(ORG_MEMBERS_TABLE)
    .select("organization_id, role")
    .eq("user_id", user.id);

  if (membershipsResult.error) {
    throw new Error(
      `Failed to load organization memberships: ${membershipsResult.error.message}`,
    );
  }

  const memberships = membershipsResult.data ?? [];
  const organizationIds = memberships.map(
    (membership) => membership.organization_id as string,
  );

  let organizations: Organization[] = [];

  if (organizationIds.length > 0) {
    const organizationsResult = await supabase
      .from(ORGS_TABLE)
      .select("id, name, slug")
      .in("id", organizationIds);

    if (organizationsResult.error) {
      throw new Error(
        `Failed to load organizations: ${organizationsResult.error.message}`,
      );
    }

    organizations = (organizationsResult.data ?? []) as Organization[];
  }

  const organizationMap = new Map(organizations.map((org) => [org.id, org]));

  const safeMemberships = memberships
    .map((membership) => {
      const organization = organizationMap.get(membership.organization_id);

      if (!organization) {
        return null;
      }

      return {
        organizationId: membership.organization_id as string,
        role: toSafeRole(membership.role as string | null),
        organization,
      } satisfies OrganizationMembership;
    })
    .filter((value): value is OrganizationMembership => Boolean(value));

  const cookieStore = await cookies();
  const preferredOrgId = cookieStore.get(ACTIVE_ORG_COOKIE)?.value;

  const activeMembership =
    safeMemberships.find((membership) => membership.organizationId === preferredOrgId) ??
    safeMemberships[0] ??
    null;

  return {
    user: {
      id: user.id,
      email: user.email,
      fullName:
        (user.user_metadata?.full_name as string | undefined) ??
        (user.user_metadata?.name as string | undefined) ??
        user.email.split("@")[0],
    },
    memberships: safeMemberships,
    activeMembership,
  };
});
