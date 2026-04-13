"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, Lock } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface SidebarModule {
  key: string;
  name: string;
  href: string;
  enabled: boolean;
}

interface AppSidebarProps {
  organizationName: string;
  modules: SidebarModule[];
}

export function AppSidebar({ organizationName, modules }: AppSidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="hidden w-72 border-r bg-card/40 p-4 lg:block">
      <div className="mb-8 rounded-lg border bg-card p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Organization
        </p>
        <div className="mt-3 flex items-center gap-2">
          <Building2 className="size-4 text-muted-foreground" />
          <p className="truncate text-sm font-semibold">{organizationName}</p>
        </div>
      </div>

      <nav className="space-y-1">
        {modules.map((module) => {
          const isActive = pathname === module.href;

          return (
            <Link
              key={module.key}
              href={module.enabled ? module.href : "#"}
              className={cn(
                "flex items-center justify-between rounded-md px-3 py-2 text-sm transition-colors",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
                !module.enabled && "cursor-not-allowed opacity-70",
              )}
              aria-disabled={!module.enabled}
            >
              <span>{module.name}</span>
              {!module.enabled ? (
                <Badge variant="outline" className="gap-1">
                  <Lock className="size-3" />
                  Restricted
                </Badge>
              ) : null}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
