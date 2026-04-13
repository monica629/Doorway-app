import { Building2 } from "lucide-react";

import { AppSidebar } from "@/components/layout/app-sidebar";
import { UserNav } from "@/components/layout/user-nav";
import { APP_MODULES } from "@/lib/app-modules";
import { canAccessModule } from "@/lib/auth/permissions";
import { Separator } from "@/components/ui/separator";
import type { UserContext } from "@/types/auth";

interface DashboardShellProps {
  userContext: UserContext;
  children: React.ReactNode;
}

export function DashboardShell({ userContext, children }: DashboardShellProps) {
  const activeOrganizationName =
    userContext.activeMembership?.organization.name ?? "No Organization";
  const activeRole = userContext.activeMembership?.role ?? null;

  const modules = APP_MODULES.map((module) => ({
    ...module,
    enabled: canAccessModule(activeRole, module.key),
  }));

  return (
    <div className="flex min-h-screen bg-muted/20">
      <AppSidebar organizationName={activeOrganizationName} modules={modules} />

      <div className="flex min-h-screen flex-1 flex-col">
        <header className="sticky top-0 z-20 border-b bg-background/90 px-4 py-3 backdrop-blur md:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Building2 className="size-4" />
              <span>{activeOrganizationName}</span>
            </div>
            <UserNav
              fullName={userContext.user.fullName}
              email={userContext.user.email}
              role={activeRole}
            />
          </div>
        </header>
        <Separator />
        <main className="flex-1 px-4 py-6 md:px-6">{children}</main>
      </div>
    </div>
  );
}
