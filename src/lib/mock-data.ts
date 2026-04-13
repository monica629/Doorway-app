import { addDays, formatISO, subDays } from "date-fns";

import type {
  AccessReviewItem,
  ActivityEvent,
  AIApprovalRequest,
  AlertItem,
  ComplianceReportSummary,
  DigitalDoorwayItem,
  GeneratedDocument,
  HealthDomain,
  IncidentRecord,
  IncidentTimelineEvent,
  LocationRecord,
  MonthlyReviewChecklist,
  OnboardingWorkflowItem,
  Organization,
  TrainingRecord,
  UserProfile,
  VendorRecord,
} from "@/lib/types";

const now = new Date();

export const demoOrganizations: Organization[] = [
  {
    id: "org-1",
    name: "Northstar Dental Group",
    dbaName: "Northstar Smiles",
    createdAt: formatISO(subDays(now, 420)),
  },
  {
    id: "org-2",
    name: "Horizon DSO Partners",
    dbaName: "Horizon Dental Care",
    createdAt: formatISO(subDays(now, 810)),
  },
];

export const demoUser: UserProfile = {
  id: "user-1",
  organizationId: "org-1",
  fullName: "Monica Cappelli",
  title: "Owner & Compliance Lead",
  email: "monica@northstardental.com",
  role: "owner",
};

export const healthDomains: HealthDomain[] = [
  {
    key: "access",
    label: "Access",
    score: 78,
    description: "MFA coverage and role review cadence across teams.",
  },
  {
    key: "vendors",
    label: "Vendors",
    score: 68,
    description: "BAA readiness and third-party risk controls.",
  },
  {
    key: "locations",
    label: "Locations",
    score: 75,
    description: "Site-level controls and acquisition onboarding maturity.",
  },
  {
    key: "ai",
    label: "AI Governance",
    score: 64,
    description: "Approval workflow and safe AI usage boundaries.",
  },
  {
    key: "training",
    label: "Training",
    score: 82,
    description: "Manager checklist completion and staff training coverage.",
  },
  {
    key: "incidents",
    label: "Incidents",
    score: 72,
    description: "Response readiness and documentation quality.",
  },
];

export const upcomingAlerts: AlertItem[] = [
  {
    id: "a-1",
    title: "BAA renewal due for ClearPath Billing",
    dueDate: formatISO(addDays(now, 8)),
    severity: "critical",
    module: "vendors",
  },
  {
    id: "a-2",
    title: "Open shared account exception at Austin West",
    dueDate: formatISO(addDays(now, 5)),
    severity: "warning",
    module: "access",
  },
  {
    id: "a-3",
    title: "Monthly manager review overdue at Phoenix East",
    dueDate: formatISO(addDays(now, 2)),
    severity: "warning",
    module: "training",
  },
];

export const recentActivity: ActivityEvent[] = [
  {
    id: "act-1",
    organizationId: "org-1",
    actor: "Leah Ramos",
    action: "Updated AI policy",
    detail: "Added PHI handling guardrails for dictation tools.",
    timestamp: formatISO(subDays(now, 1)),
  },
  {
    id: "act-2",
    organizationId: "org-1",
    actor: "Monica Cappelli",
    action: "Generated BAA",
    detail: "Created BAA for BrightByte Analytics.",
    timestamp: formatISO(subDays(now, 2)),
  },
  {
    id: "act-3",
    organizationId: "org-1",
    actor: "IT Security Team",
    action: "Closed incident",
    detail: "Resolved suspicious forwarding rule at Dallas South.",
    timestamp: formatISO(subDays(now, 4)),
  },
];

export const doorwayInventory: DigitalDoorwayItem[] = [
  {
    id: "door-1",
    organizationId: "org-1",
    category: "identity",
    name: "Practice management admin accounts",
    owner: "Security Team",
    riskLevel: "high",
    status: "needs_attention",
    lastReviewDate: formatISO(subDays(now, 38)),
    nextReviewDate: formatISO(addDays(now, 7)),
    notes: "Legacy admin account needs owner reassignment.",
  },
  {
    id: "door-2",
    organizationId: "org-1",
    category: "vendor",
    name: "Revenue cycle outsourcing portal",
    owner: "Regional Ops",
    riskLevel: "critical",
    status: "overdue",
    lastReviewDate: formatISO(subDays(now, 98)),
    nextReviewDate: formatISO(subDays(now, 5)),
  },
  {
    id: "door-3",
    organizationId: "org-1",
    category: "ai",
    name: "AI recall reminder assistant",
    owner: "Marketing Director",
    riskLevel: "medium",
    status: "on_track",
    lastReviewDate: formatISO(subDays(now, 18)),
    nextReviewDate: formatISO(addDays(now, 30)),
  },
];

export const accessReviews: AccessReviewItem[] = [
  {
    id: "acc-1",
    employeeName: "Taylor Shaw",
    location: "Austin West",
    role: "Office Manager",
    systems: ["PMS", "Imaging", "HRIS"],
    mfaEnabled: true,
    sharedAccountFlag: false,
    lastReviewDate: formatISO(subDays(now, 16)),
  },
  {
    id: "acc-2",
    employeeName: "Nina Patel",
    location: "Dallas South",
    role: "Front Desk",
    systems: ["PMS", "Payment Gateway"],
    mfaEnabled: false,
    sharedAccountFlag: true,
    lastReviewDate: formatISO(subDays(now, 47)),
  },
];

export const workflowItems: OnboardingWorkflowItem[] = [
  {
    id: "wf-1",
    employeeName: "Jordan Miles",
    type: "onboarding",
    owner: "Regional Manager",
    status: "in_progress",
    dueDate: formatISO(addDays(now, 2)),
  },
  {
    id: "wf-2",
    employeeName: "Casey Nguyen",
    type: "offboarding",
    owner: "IT Security",
    status: "not_started",
    dueDate: formatISO(addDays(now, 1)),
  },
];

export const vendors: VendorRecord[] = [
  {
    id: "ven-1",
    organizationId: "org-1",
    name: "ClearPath Billing",
    serviceType: "Revenue Cycle Management",
    contactName: "James Porter",
    contactEmail: "jporter@clearpath.io",
    status: "active",
    baaStatus: "signed",
    baaExpiresAt: formatISO(addDays(now, 8)),
    riskLevel: "high",
    systemsAccessed: ["PMS", "Claims Engine"],
    lastReviewDate: formatISO(subDays(now, 32)),
  },
  {
    id: "ven-2",
    organizationId: "org-1",
    name: "BrightByte Analytics",
    serviceType: "Business Intelligence",
    contactName: "Sharon Lee",
    contactEmail: "slee@brightbyte.ai",
    status: "pending_review",
    baaStatus: "pending",
    baaExpiresAt: formatISO(addDays(now, 30)),
    riskLevel: "medium",
    systemsAccessed: ["Data Warehouse"],
    lastReviewDate: formatISO(subDays(now, 12)),
  },
  {
    id: "ven-3",
    organizationId: "org-1",
    name: "VoiceSpark Assist",
    serviceType: "AI Call Summaries",
    contactName: "Ivy Martinez",
    contactEmail: "ivy@voicespark.co",
    status: "active",
    baaStatus: "expired",
    baaExpiresAt: formatISO(subDays(now, 10)),
    riskLevel: "critical",
    systemsAccessed: ["VoIP", "Patient Messaging"],
    lastReviewDate: formatISO(subDays(now, 90)),
  },
];

export const generatedDocuments: GeneratedDocument[] = [
  {
    id: "doc-1",
    organizationId: "org-1",
    type: "security_policy",
    title: "Enterprise Security Policy",
    version: "v3.2",
    effectiveDate: formatISO(subDays(now, 60)),
    body: "All workforce members must follow least privilege and MFA controls...",
    createdBy: "Monica Cappelli",
  },
  {
    id: "doc-2",
    organizationId: "org-1",
    type: "ai_policy",
    title: "Responsible AI Use Policy",
    version: "v1.4",
    effectiveDate: formatISO(subDays(now, 20)),
    body: "AI tools may only be used after privacy review and approved use-case mapping...",
    createdBy: "Leah Ramos",
  },
];

export const aiApprovals: AIApprovalRequest[] = [
  {
    id: "ai-1",
    toolName: "VoiceSpark Assist",
    requestedBy: "Front Office Program Lead",
    useCase: "Summarize incoming call notes.",
    phiExposure: true,
    status: "pending",
    riskLevel: "high",
  },
  {
    id: "ai-2",
    toolName: "Canva AI Copy",
    requestedBy: "Marketing Manager",
    useCase: "Draft social captions.",
    phiExposure: false,
    status: "approved",
    riskLevel: "low",
  },
];

export const locations: LocationRecord[] = [
  {
    id: "loc-1",
    name: "Austin West",
    market: "Texas",
    manager: "Taylor Shaw",
    openedAt: formatISO(subDays(now, 580)),
    complianceScore: 79,
    integrationPhase: "stabilization",
  },
  {
    id: "loc-2",
    name: "Phoenix East",
    market: "Arizona",
    manager: "Ariana Bell",
    openedAt: formatISO(subDays(now, 120)),
    complianceScore: 66,
    integrationPhase: "training",
  },
  {
    id: "loc-3",
    name: "Denver Midtown",
    market: "Colorado",
    manager: "Derek Lee",
    openedAt: formatISO(subDays(now, 22)),
    complianceScore: 58,
    integrationPhase: "technical",
  },
];

export const staffTraining: TrainingRecord[] = [
  {
    id: "tr-1",
    employeeName: "Nina Patel",
    role: "Front Desk",
    location: "Dallas South",
    assignedTraining: "Phishing Simulation + Response",
    dueDate: formatISO(addDays(now, 3)),
  },
  {
    id: "tr-2",
    employeeName: "Jordan Miles",
    role: "Hygiene Assistant",
    location: "Austin West",
    assignedTraining: "Secure Messaging Basics",
    dueDate: formatISO(subDays(now, 2)),
    completedAt: formatISO(subDays(now, 1)),
  },
];

export const monthlyManagerReview: MonthlyReviewChecklist = {
  id: "mr-1",
  manager: "Taylor Shaw",
  location: "Austin West",
  month: "April 2026",
  checks: [
    { label: "Verified user account roster with HR changes", complete: true },
    { label: "Reviewed shared account exceptions", complete: false },
    { label: "Validated BAAs for active vendors at this location", complete: true },
    { label: "Confirmed incident response contacts are up to date", complete: true },
  ],
  notes: "Need to resolve one shared account used for legacy scanner.",
};

export const incidents: IncidentRecord[] = [
  {
    id: "inc-1",
    organizationId: "org-1",
    title: "Suspicious forwarding rule detected",
    severity: "high",
    discoveredAt: formatISO(subDays(now, 8)),
    status: "contained",
    summary: "A mailbox rule auto-forwarded patient reminders to an external domain.",
  },
  {
    id: "inc-2",
    organizationId: "org-1",
    title: "Lost encrypted tablet at satellite office",
    severity: "medium",
    discoveredAt: formatISO(subDays(now, 19)),
    status: "closed",
    summary: "MDM wipe issued and inventory controls updated.",
  },
];

export const incidentTimeline: IncidentTimelineEvent[] = [
  {
    id: "it-1",
    incidentId: "inc-1",
    timestamp: formatISO(subDays(now, 8)),
    actor: "Office Manager",
    note: "Unusual external email replies observed by front desk.",
  },
  {
    id: "it-2",
    incidentId: "inc-1",
    timestamp: formatISO(subDays(now, 7)),
    actor: "IT Security",
    note: "Forwarding rule disabled and password reset enforced.",
  },
  {
    id: "it-3",
    incidentId: "inc-1",
    timestamp: formatISO(subDays(now, 6)),
    actor: "Compliance Lead",
    note: "Risk assessment completed and communication logged.",
  },
];

export const complianceReports: ComplianceReportSummary[] = [
  {
    id: "rep-1",
    periodLabel: "March 2026",
    generatedAt: formatISO(subDays(now, 15)),
    generatedBy: "Monica Cappelli",
    score: 74,
    highlights: [
      "Training completion climbed from 81% to 93%.",
      "One critical vendor BAA remains expired and escalated.",
      "AI request workflow adopted by all regional managers.",
    ],
  },
];

export function computeOverallHealthScore(domains: HealthDomain[]): number {
  const total = domains.reduce((sum, domain) => sum + domain.score, 0);
  return Math.round(total / domains.length);
}
