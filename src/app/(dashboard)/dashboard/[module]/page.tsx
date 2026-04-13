import { notFound } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { APP_MODULES } from "@/lib/app-modules";
import { getUserContext } from "@/lib/auth/context";
import { canAccessModule, getRequiredRoleForModule } from "@/lib/auth/permissions";

interface ModulePageProps {
  params: Promise<{
    module: string;
  }>;
}

export default async function ModulePage({ params }: ModulePageProps) {
  const { module } = await params;
  const moduleDefinition = APP_MODULES.find((item) => item.key === module);

  if (!moduleDefinition || moduleDefinition.key === "dashboard") {
    notFound();
  }

  const userContext = await getUserContext();
  const role = userContext?.activeMembership?.role;
  const allowed = canAccessModule(role, moduleDefinition.key);
  const requiredRole = getRequiredRoleForModule(moduleDefinition.key);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-2">
        <h1 className="text-2xl font-semibold tracking-tight">{moduleDefinition.name}</h1>
        <Badge variant={allowed ? "secondary" : "outline"}>
          {allowed ? "Access granted" : `Requires ${requiredRole}`}
        </Badge>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Module scaffold ready</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <p>{moduleDefinition.description}</p>
          {allowed ? (
            <p>
              This feature area is authorized for your role and ready for the next
              implementation phase.
            </p>
          ) : (
            <p>
              You can see this route, but actions will remain blocked until role
              requirements are met.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
