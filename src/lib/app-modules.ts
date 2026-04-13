import type { AppModule } from "@/lib/auth/permissions";

export interface AppModuleDefinition {
  key: AppModule;
  name: string;
  description: string;
  href: string;
}

export const APP_MODULES: AppModuleDefinition[] = [
  {
    key: "dashboard",
    name: "Dashboard",
    description: "Executive overview and compliance status at-a-glance.",
    href: "/dashboard",
  },
  {
    key: "vendor-management",
    name: "Vendor Management + BAA",
    description: "Track vendors and generate Business Associate Agreements.",
    href: "/dashboard/vendor-management",
  },
  {
    key: "document-generator",
    name: "Document Generator",
    description: "Create policy, training, and evidence documentation.",
    href: "/dashboard/document-generator",
  },
  {
    key: "access-management",
    name: "Access Management",
    description: "Provision, review, and audit user access controls.",
    href: "/dashboard/access-management",
  },
  {
    key: "multi-location",
    name: "Multi-Location",
    description: "Manage clinic-level compliance views and controls.",
    href: "/dashboard/multi-location",
  },
  {
    key: "ai-governance",
    name: "AI Governance",
    description: "Monitor AI use policies, approvals, and risk registers.",
    href: "/dashboard/ai-governance",
  },
  {
    key: "incident-response",
    name: "Incident Response",
    description: "Prepare, track, and resolve security incidents quickly.",
    href: "/dashboard/incident-response",
  },
];
