import type { LucideIcon } from "lucide-react";
import {
  Activity,
  BookCheck,
  Bot,
  Building2,
  ClipboardList,
  FileStack,
  Gauge,
  KeyRound,
  ShieldAlert,
  UsersRound,
} from "lucide-react";

import type { AppRole } from "@/lib/types";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  minimumRole?: AppRole;
}

export const appNavigation: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: Gauge },
  { href: "/inventory", label: "Digital Doorways", icon: Building2 },
  { href: "/access", label: "Access & Identity", icon: KeyRound },
  { href: "/vendors", label: "Vendors & BAAs", icon: UsersRound },
  { href: "/documents", label: "Document Generator", icon: FileStack },
  { href: "/ai-governance", label: "AI Governance", icon: Bot, minimumRole: "office_manager" },
  { href: "/locations", label: "Locations", icon: ClipboardList },
  { href: "/training", label: "Training", icon: BookCheck },
  { href: "/incidents", label: "Incidents", icon: ShieldAlert },
  { href: "/reports", label: "Reports", icon: Activity, minimumRole: "regional_manager" },
];
