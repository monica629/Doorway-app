export type AppRole = "owner" | "regional_manager" | "office_manager" | "it_security";

export type RiskLevel = "low" | "medium" | "high" | "critical";
export type ReviewStatus = "on_track" | "needs_attention" | "overdue";
export type VendorStatus = "active" | "pending_review" | "suspended";
export type DocumentType =
  | "baa"
  | "nda"
  | "vendor_access"
  | "security_policy"
  | "ai_policy";

export type IncidentSeverity = "low" | "medium" | "high" | "critical";

export interface Organization {
  id: string;
  name: string;
  dbaName: string;
  createdAt: string;
}

export interface UserProfile {
  id: string;
  organizationId: string;
  fullName: string;
  title: string;
  email: string;
  role: AppRole;
}

export interface HealthDomain {
  key: "access" | "vendors" | "locations" | "ai" | "training" | "incidents";
  label: string;
  score: number;
  description: string;
}

export interface AlertItem {
  id: string;
  title: string;
  dueDate: string;
  severity: "info" | "warning" | "critical";
  module:
    | "vendors"
    | "access"
    | "locations"
    | "ai"
    | "training"
    | "incidents"
    | "inventory";
}

export interface ActivityEvent {
  id: string;
  organizationId: string;
  actor: string;
  action: string;
  detail: string;
  timestamp: string;
}

export interface DigitalDoorwayItem {
  id: string;
  organizationId: string;
  category:
    | "identity"
    | "vendor"
    | "location"
    | "network"
    | "ai"
    | "policy"
    | "training";
  name: string;
  owner: string;
  riskLevel: RiskLevel;
  status: ReviewStatus;
  lastReviewDate: string;
  nextReviewDate: string;
  notes?: string;
}

export interface AccessReviewItem {
  id: string;
  employeeName: string;
  location: string;
  role: string;
  systems: string[];
  mfaEnabled: boolean;
  sharedAccountFlag: boolean;
  lastReviewDate: string;
}

export interface OnboardingWorkflowItem {
  id: string;
  employeeName: string;
  type: "onboarding" | "offboarding";
  owner: string;
  status: "not_started" | "in_progress" | "complete";
  dueDate: string;
}

export interface VendorRecord {
  id: string;
  organizationId: string;
  name: string;
  serviceType: string;
  contactName: string;
  contactEmail: string;
  status: VendorStatus;
  baaStatus: "signed" | "pending" | "expired";
  baaExpiresAt: string;
  riskLevel: RiskLevel;
  systemsAccessed: string[];
  lastReviewDate: string;
}

export interface GeneratedDocument {
  id: string;
  organizationId: string;
  type: DocumentType;
  title: string;
  version: string;
  effectiveDate: string;
  body: string;
  createdBy: string;
}

export interface AIApprovalRequest {
  id: string;
  toolName: string;
  requestedBy: string;
  useCase: string;
  phiExposure: boolean;
  status: "pending" | "approved" | "rejected";
  riskLevel: RiskLevel;
}

export interface LocationRecord {
  id: string;
  name: string;
  market: string;
  manager: string;
  openedAt: string;
  complianceScore: number;
  integrationPhase: "discovery" | "technical" | "training" | "stabilization";
}

export interface TrainingRecord {
  id: string;
  employeeName: string;
  role: string;
  location: string;
  assignedTraining: string;
  dueDate: string;
  completedAt?: string;
}

export interface MonthlyReviewChecklist {
  id: string;
  manager: string;
  location: string;
  month: string;
  checks: { label: string; complete: boolean }[];
  notes?: string;
}

export interface IncidentRecord {
  id: string;
  organizationId: string;
  title: string;
  severity: IncidentSeverity;
  discoveredAt: string;
  status: "open" | "contained" | "closed";
  summary: string;
}

export interface IncidentTimelineEvent {
  id: string;
  incidentId: string;
  timestamp: string;
  actor: string;
  note: string;
}

export interface ComplianceReportSummary {
  id: string;
  periodLabel: string;
  generatedAt: string;
  generatedBy: string;
  score: number;
  highlights: string[];
}

export interface BaaGeneratorValues {
  effectiveDate: string;
  coveredEntity: string;
  vendorName: string;
  servicesDescription: string;
  termYears: number;
  jurisdiction: string;
  securityContact: string;
  breachWindowHours: number;
  customClauses?: string;
}

export interface DocumentGeneratorValues {
  type: DocumentType;
  title: string;
  effectiveDate: string;
  partyA: string;
  partyB: string;
  body: string;
}
