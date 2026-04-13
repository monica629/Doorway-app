"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LifeBuoy } from "lucide-react";

import { roleCanAccess } from "@/lib/rbac";
import { appNavigation } from "@/lib/navigation";
import type { AppRole, Organization } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

type AppSidebarProps = {
  org: Organization;
  role: AppRole;
};

export function AppSidebar({ org, role }: AppSidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex lg:w-72 lg:flex-col lg:border-r lg:bg-card/70">
      <div className="p-5">
        <p className="text-xs uppercase tracking-widest text-muted-foreground">
          Digital Doorways
        </p>
        <h2 className="mt-1 text-lg font-semibold">{org.name}</h2>
        <Badge className="mt-3" variant="secondary">
          {role}
        </Badge>
      </div>
      <Separator />
      <nav className="flex-1 space-y-1 p-3">
        {appNavigation
          .filter((item) => roleCanAccess(role, item.minimumRole))
          .map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link key={item.href} href={item.href}>
                <Button
                  variant={isActive ? "default" : "ghost"}
                  className={cn(
                    "h-10 w-full justify-start gap-2",
                    !isActive && "text-muted-foreground",
                  )}
                >
                  <Icon className="size-4" />
                  {item.label}
                </Button>
              </Link>
            );
          })}
      </nav>
      <div className="p-4">
        <div className="rounded-lg border bg-background p-3 text-sm">
          <div className="mb-1 flex items-center gap-2 font-medium">
            <LifeBuoy className="size-4 text-primary" />
            Why this matters
          </div>
          <p className="text-xs text-muted-foreground">
            Strong controls over every digital doorway reduce disruption, legal risk, and
            patient trust erosion.
          </p>
        </div>
      </div>
    </aside>
  );
}
