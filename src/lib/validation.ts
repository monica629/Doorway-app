import { z } from "zod";

export const doorwaySchema = z.object({
  name: z.string().min(3, "Doorway name is required."),
  category: z.enum([
    "identity",
    "vendor",
    "location",
    "network",
    "ai",
    "policy",
    "training",
  ]),
  owner: z.string().min(2, "Owner is required."),
  riskLevel: z.enum(["low", "medium", "high", "critical"]),
  lastReviewDate: z.string().min(1, "Last review date is required."),
  nextReviewDate: z.string().min(1, "Next review date is required."),
  status: z.enum(["on_track", "needs_attention", "overdue"]),
  notes: z.string().optional(),
});

export const vendorSchema = z.object({
  name: z.string().min(2, "Vendor name is required."),
  serviceType: z.string().min(2, "Service type is required."),
  contactName: z.string().min(2, "Contact name is required."),
  contactEmail: z.string().email("Enter a valid email."),
  status: z.enum(["active", "pending_review", "suspended"]),
  baaStatus: z.enum(["signed", "pending", "expired"]),
  baaExpiresAt: z.string().min(1, "BAA expiration is required."),
  riskLevel: z.enum(["low", "medium", "high", "critical"]),
  systemsAccessed: z.string().min(1, "List at least one system."),
  lastReviewDate: z.string().min(1, "Last review date is required."),
});

export const baaGeneratorSchema = z.object({
  effectiveDate: z.string().min(1, "Effective date is required."),
  coveredEntity: z.string().min(2, "Covered entity is required."),
  vendorName: z.string().min(2, "Business associate is required."),
  servicesDescription: z.string().min(10, "Describe covered services."),
  termYears: z.number().min(1).max(10),
  jurisdiction: z.string().min(2, "State or jurisdiction is required."),
  securityContact: z.string().min(2, "Security contact is required."),
  breachWindowHours: z.number().min(1).max(168),
  customClauses: z.string().optional(),
});

export const documentGeneratorSchema = z.object({
  type: z.enum(["baa", "nda", "vendor_access", "security_policy", "ai_policy"]),
  title: z.string().min(3, "Document title is required."),
  effectiveDate: z.string().min(1, "Effective date is required."),
  partyA: z.string().min(2, "Party A is required."),
  partyB: z.string().min(2, "Party B is required."),
  body: z.string().min(20, "Document body must be detailed."),
});

export type DoorwayFormValues = z.infer<typeof doorwaySchema>;
export type VendorFormValues = z.infer<typeof vendorSchema>;
export type BaaGeneratorFormValues = z.infer<typeof baaGeneratorSchema>;
export type DocumentGeneratorFormValues = z.infer<typeof documentGeneratorSchema>;
export type AIApprovalFormValues = z.infer<typeof aiApprovalSchema>;
export type IncidentWorksheetFormValues = z.infer<typeof incidentWorksheetSchema>;
export type MonthlyReviewFormValues = z.infer<typeof monthlyReviewSchema>;

export const aiApprovalSchema = z.object({
  toolName: z.string().min(2, "Tool name is required."),
  requestedBy: z.string().min(2, "Requester is required."),
  useCase: z.string().min(10, "Use case details are required."),
  phiExposure: z.boolean(),
  riskLevel: z.enum(["low", "medium", "high", "critical"]),
});

export const incidentWorksheetSchema = z.object({
  title: z.string().min(4, "Incident title is required."),
  severity: z.enum(["low", "medium", "high", "critical"]),
  discoveredAt: z.string().min(1, "Discovery date/time is required."),
  reporter: z.string().min(2, "Reporter is required."),
  systemsAffected: z.string().min(2, "Systems affected is required."),
  immediateActions: z.string().min(10, "Document immediate actions."),
  phiInvolved: z.boolean(),
  patientImpactSummary: z.string().min(5, "Add impact summary."),
  containmentOwner: z.string().min(2, "Containment owner is required."),
  communicationPlan: z.string().min(10, "Document communication plan."),
});

export const reportGeneratorSchema = z.object({
  reportMonth: z.string().min(2, "Report month is required."),
  preparedBy: z.string().min(2, "Prepared by is required."),
  highlights: z.string().min(20, "Provide meaningful highlights."),
  nextMonthFocus: z.string().min(15, "Provide next month focus."),
});

export const monthlyReviewSchema = z.object({
  manager: z.string().min(2, "Manager name is required."),
  location: z.string().min(2, "Location is required."),
  month: z.string().min(2, "Month is required."),
  rosterReviewed: z.boolean(),
  sharedAccountsReviewed: z.boolean(),
  vendorBaaReviewed: z.boolean(),
  incidentContactsReviewed: z.boolean(),
  notes: z.string().optional(),
});
