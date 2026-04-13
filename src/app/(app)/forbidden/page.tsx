import Link from "next/link";
import { ShieldX } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function ForbiddenPage() {
  return (
    <div className="mx-auto max-w-xl py-14">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShieldX className="size-5 text-destructive" />
            Access restricted
          </CardTitle>
          <CardDescription>
            Your role does not have permission for this section. Contact your organization owner or
            IT/security lead if you need access.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Link href="/dashboard">
            <Button>Return to dashboard</Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
