import { requireAppContext } from "@/lib/auth";
import { AppSidebar } from "@/components/app-sidebar";
import { AppTopbar } from "@/components/app-topbar";
import { MobileNav } from "@/components/mobile-nav";

export default async function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const context = await requireAppContext();

  return (
    <div className="min-h-screen bg-muted/20">
      <div className="flex min-h-screen">
        <AppSidebar org={context.organization} role={context.user.role} />
        <div className="flex min-h-screen min-w-0 flex-1 flex-col">
          <AppTopbar organization={context.organization} user={context.user} />
          <MobileNav role={context.user.role} />
          <main className="flex-1 p-4 md:p-6">{children}</main>
        </div>
      </div>
    </div>
  );
}
