import Link from "next/link";
import { Home } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <p className="text-sm uppercase tracking-widest text-muted-foreground">
        Digital Doorways
      </p>
      <h2 className="text-3xl font-semibold">Page not found</h2>
      <p className="max-w-md text-sm text-muted-foreground">
        The requested module could not be found. Use the dashboard to continue operations.
      </p>
      <Button render={<Link href="/dashboard" />}>
        <Home className="size-4" />
        Return to dashboard
      </Button>
    </div>
  );
}
