import { redirect } from "next/navigation";

import { DashboardShell } from "@/components/layout/dashboard-shell";
import { getUserContext } from "@/lib/auth/context";

export default async function ProtectedLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const userContext = await getUserContext();

  if (!userContext) {
    redirect("/login");
  }

  return <DashboardShell userContext={userContext}>{children}</DashboardShell>;
}
