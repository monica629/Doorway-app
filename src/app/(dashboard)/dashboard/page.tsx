import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { APP_MODULES } from "@/lib/app-modules";
import { getUserContext } from "@/lib/auth/context";
import { canAccessModule, getRequiredRoleForModule } from "@/lib/auth/permissions";

export default async function DashboardPage() {
  const userContext = await getUserContext();
  const activeRole = userContext?.activeMembership?.role;
  const hasOrg = Boolean(userContext?.activeMembership);

  return (
    <div className="space-y-6">
      <section>
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Central command for compliance, security, and governance workflows.
        </p>
      </section>

      {!hasOrg ? (
        <Card className="border-dashed">
          <CardHeader>
            <CardTitle>No organization membership found</CardTitle>
            <CardDescription>
              Add this user to an organization in Supabase to unlock modules.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Expected tables:
            <code className="ml-2 rounded bg-muted px-1 py-0.5">
              organizations
            </code>
            and
            <code className="ml-2 rounded bg-muted px-1 py-0.5">
              organization_members
            </code>
            .
          </CardContent>
        </Card>
      ) : null}

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {APP_MODULES.map((module) => {
          const enabled = canAccessModule(activeRole, module.key);
          const requiredRole = getRequiredRoleForModule(module.key);

          return (
            <Card key={module.key}>
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-base">{module.name}</CardTitle>
                  {enabled ? (
                    <Badge variant="secondary" className="gap-1">
                      <ShieldCheck className="size-3" />
                      Enabled
                    </Badge>
                  ) : (
                    <Badge variant="outline">Requires {requiredRole}</Badge>
                  )}
                </div>
                <CardDescription>{module.description}</CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                {enabled
                  ? "Ready for implementation in the next feature pass."
                  : "Your current role does not grant access to this module."}
              </CardContent>
              <CardFooter className="justify-end">
                {enabled ? (
                  <Button render={<Link href={module.href} />} size="sm" className="gap-2">
                    Open
                    <ArrowRight className="size-3.5" />
                  </Button>
                ) : (
                  <Button size="sm" variant="outline" disabled>
                    Locked
                  </Button>
                )}
              </CardFooter>
            </Card>
          );
        })}
      </section>
    </div>
  );
}
