"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { roleCanAccess } from "@/lib/rbac";
import { appNavigation } from "@/lib/navigation";
import type { AppRole } from "@/lib/types";
import { cn } from "@/lib/utils";

export function MobileNav({ role }: { role: AppRole }) {
  const pathname = usePathname();
  const links = appNavigation.filter((item) => roleCanAccess(role, item.minimumRole));

  return (
    <nav className="border-b bg-card lg:hidden">
      <div className="flex gap-2 overflow-x-auto p-2">
        {links.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "shrink-0 rounded-md px-3 py-2 text-xs font-medium",
                isActive ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
