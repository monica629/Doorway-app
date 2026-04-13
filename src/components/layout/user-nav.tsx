import { LogOut } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { OrganizationRole } from "@/types/auth";

interface UserNavProps {
  fullName: string;
  email: string;
  role: OrganizationRole | null;
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function UserNav({ fullName, email, role }: UserNavProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="hidden text-right md:block">
        <p className="text-sm font-medium">{fullName}</p>
        <p className="text-xs text-muted-foreground">{email}</p>
      </div>
      <Avatar>
        <AvatarFallback>{getInitials(fullName)}</AvatarFallback>
      </Avatar>
      {role ? <Badge variant="secondary">{role}</Badge> : null}
      <form action="/auth/logout" method="post">
        <Button type="submit" variant="outline" size="sm" className="gap-2">
          <LogOut className="size-3.5" />
          Sign out
        </Button>
      </form>
    </div>
  );
}
