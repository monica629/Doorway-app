import { redirect } from "next/navigation";

import { demoOrganizations, demoUser } from "@/lib/mock-data";
import { createClient } from "@/lib/supabase/server";
import { hasSupabaseEnv } from "@/lib/supabase/env";
import type { Organization, UserProfile } from "@/lib/types";

export interface AppContext {
  user: UserProfile;
  organization: Organization;
  organizations: Organization[];
}

export async function getAppContext(): Promise<AppContext | null> {
  if (!hasSupabaseEnv()) {
    return {
      user: demoUser,
      organization: demoOrganizations[0],
      organizations: demoOrganizations,
    };
  }

  const supabase = await createClient();
  if (!supabase) {
    return null;
  }

  const {
    data: { user: authUser },
  } = await supabase.auth.getUser();

  if (!authUser) {
    return null;
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", authUser.id)
    .single();

  if (!profile) {
    return null;
  }

  const { data: organization } = await supabase
    .from("organizations")
    .select("*")
    .eq("id", profile.organization_id)
    .single();

  if (!organization) {
    return null;
  }

  const { data: organizations } = await supabase
    .from("organizations")
    .select("*")
    .order("name", { ascending: true });

  return {
    user: {
      id: profile.id,
      organizationId: profile.organization_id,
      fullName: profile.full_name,
      title: profile.title,
      email: profile.email,
      role: profile.role,
    },
    organization: {
      id: organization.id,
      name: organization.name,
      dbaName: organization.dba_name,
      createdAt: organization.created_at,
    },
    organizations:
      organizations?.map((item) => ({
        id: item.id,
        name: item.name,
        dbaName: item.dba_name,
        createdAt: item.created_at,
      })) ?? [],
  };
}

export async function requireAppContext() {
  const context = await getAppContext();
  if (!context) {
    redirect("/login");
  }
  return context;
}
