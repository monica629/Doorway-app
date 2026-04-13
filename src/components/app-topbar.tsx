"use client";

import { LogOut, ShieldCheck } from "lucide-react";

import type { Organization, UserProfile } from "@/lib/types";
import { signOutAction } from "@/app/actions";
import { Button } from "@/components/ui/button";

type AppTopbarProps = {
  user: UserProfile;
  organization: Organization;
};

export function AppTopbar({ user, organization }: AppTopbarProps) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 border-b bg-background px-4 py-3 md:px-6">
      <div>
        <p className="text-xs uppercase tracking-widest text-muted-foreground">
          Digital Doorways
        </p>
        <h1 className="text-base font-semibold md:text-lg">{organization.dbaName}</h1>
      </div>

      <div className="flex items-center gap-2 md:gap-3">
        <div className="hidden items-center gap-2 rounded-full border bg-muted/50 px-3 py-1 text-xs text-muted-foreground sm:flex">
          <ShieldCheck className="size-3.5 text-emerald-600" />
          {user.fullName} · {user.role.replace("_", " ")}
        </div>
        <form action={signOutAction}>
          <Button type="submit" variant="outline" size="sm">
            <LogOut className="size-4" />
            Sign out
          </Button>
        </form>
      </div>
    </header>
  );
}
