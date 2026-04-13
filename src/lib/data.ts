import {
  accessReviews,
  aiApprovals,
  complianceReports,
  computeOverallHealthScore,
  doorwayInventory,
  generatedDocuments,
  healthDomains,
  incidents,
  incidentTimeline,
  locations,
  monthlyManagerReview,
  recentActivity,
  staffTraining,
  upcomingAlerts,
  vendors,
  workflowItems,
} from "@/lib/mock-data";
import { createClient } from "@/lib/supabase/server";
import { hasSupabaseEnv } from "@/lib/supabase/env";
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
  TrainingRecord,
  VendorRecord,
} from "@/lib/types";

export interface DashboardData {
  healthDomains: HealthDomain[];
  healthScore: number;
  alerts: AlertItem[];
  activity: ActivityEvent[];
}

export async function getDashboardData(): Promise<DashboardData> {
  if (!hasSupabaseEnv()) {
    return {
      healthDomains,
      healthScore: computeOverallHealthScore(healthDomains),
      alerts: upcomingAlerts,
      activity: recentActivity,
    };
  }

  const supabase = await createClient();
  if (!supabase) {
    return {
      healthDomains,
      healthScore: computeOverallHealthScore(healthDomains),
      alerts: upcomingAlerts,
      activity: recentActivity,
    };
  }

  const [{ data: domainRows }, { data: alertRows }, { data: activityRows }] = await Promise.all([
    supabase.from("health_domains").select("*"),
    supabase.from("alerts").select("*").order("due_date", { ascending: true }).limit(8),
    supabase.from("activity_events").select("*").order("timestamp", { ascending: false }).limit(20),
  ]);

  const mappedDomains: HealthDomain[] =
    domainRows?.map((row) => ({
      key: row.key,
      label: row.label,
      score: row.score,
      description: row.description,
    })) ?? healthDomains;

  return {
    healthDomains: mappedDomains,
    healthScore: computeOverallHealthScore(mappedDomains),
    alerts:
      alertRows?.map((row) => ({
        id: row.id,
        title: row.title,
        dueDate: row.due_date,
        severity: row.severity,
        module: row.module,
      })) ?? upcomingAlerts,
    activity:
      activityRows?.map((row) => ({
        id: row.id,
        organizationId: row.organization_id,
        actor: row.actor,
        action: row.action,
        detail: row.detail,
        timestamp: row.timestamp,
      })) ?? recentActivity,
  };
}

export async function getDoorwayInventory(): Promise<DigitalDoorwayItem[]> {
  if (!hasSupabaseEnv()) return doorwayInventory;
  const supabase = await createClient();
  if (!supabase) return doorwayInventory;

  const { data } = await supabase.from("digital_doorways").select("*").order("next_review_date");
  return (
    data?.map((row) => ({
      id: row.id,
      organizationId: row.organization_id,
      category: row.category,
      name: row.name,
      owner: row.owner,
      riskLevel: row.risk_level,
      status: row.status,
      lastReviewDate: row.last_review_date,
      nextReviewDate: row.next_review_date,
      notes: row.notes ?? undefined,
    })) ?? doorwayInventory
  );
}

export async function getAccessData(): Promise<{
  reviews: AccessReviewItem[];
  workflows: OnboardingWorkflowItem[];
}> {
  if (!hasSupabaseEnv()) return { reviews: accessReviews, workflows: workflowItems };
  const supabase = await createClient();
  if (!supabase) return { reviews: accessReviews, workflows: workflowItems };

  const [{ data: reviewRows }, { data: workflowRows }] = await Promise.all([
    supabase.from("access_reviews").select("*").order("last_review_date", { ascending: false }),
    supabase.from("workflows").select("*").order("due_date"),
  ]);

  return {
    reviews:
      reviewRows?.map((row) => ({
        id: row.id,
        employeeName: row.employee_name,
        location: row.location,
        role: row.role,
        systems: row.systems,
        mfaEnabled: row.mfa_enabled,
        sharedAccountFlag: row.shared_account_flag,
        lastReviewDate: row.last_review_date,
      })) ?? accessReviews,
    workflows:
      workflowRows?.map((row) => ({
        id: row.id,
        employeeName: row.employee_name,
        type: row.type,
        owner: row.owner,
        status: row.status,
        dueDate: row.due_date,
      })) ?? workflowItems,
  };
}

export async function getVendors(): Promise<VendorRecord[]> {
  if (!hasSupabaseEnv()) return vendors;
  const supabase = await createClient();
  if (!supabase) return vendors;

  const { data } = await supabase.from("vendors").select("*").order("name");
  return (
    data?.map((row) => ({
      id: row.id,
      organizationId: row.organization_id,
      name: row.name,
      serviceType: row.service_type,
      contactName: row.contact_name,
      contactEmail: row.contact_email,
      status: row.status,
      baaStatus: row.baa_status,
      baaExpiresAt: row.baa_expires_at,
      riskLevel: row.risk_level,
      systemsAccessed: row.systems_accessed,
      lastReviewDate: row.last_review_date,
    })) ?? vendors
  );
}

export async function getDocuments(): Promise<GeneratedDocument[]> {
  if (!hasSupabaseEnv()) return generatedDocuments;
  const supabase = await createClient();
  if (!supabase) return generatedDocuments;

  const { data } = await supabase.from("generated_documents").select("*").order("effective_date");
  return (
    data?.map((row) => ({
      id: row.id,
      organizationId: row.organization_id,
      type: row.type,
      title: row.title,
      version: row.version,
      effectiveDate: row.effective_date,
      body: row.body,
      createdBy: row.created_by,
    })) ?? generatedDocuments
  );
}

export async function getAIGovernanceData(): Promise<AIApprovalRequest[]> {
  if (!hasSupabaseEnv()) return aiApprovals;
  const supabase = await createClient();
  if (!supabase) return aiApprovals;

  const { data } = await supabase.from("ai_approvals").select("*").order("created_at", { ascending: false });
  return (
    data?.map((row) => ({
      id: row.id,
      toolName: row.tool_name,
      requestedBy: row.requested_by,
      useCase: row.use_case,
      phiExposure: row.phi_exposure,
      status: row.status,
      riskLevel: row.risk_level,
    })) ?? aiApprovals
  );
}

export async function getLocations(): Promise<LocationRecord[]> {
  if (!hasSupabaseEnv()) return locations;
  const supabase = await createClient();
  if (!supabase) return locations;

  const { data } = await supabase.from("locations").select("*").order("name");
  return (
    data?.map((row) => ({
      id: row.id,
      name: row.name,
      market: row.market,
      manager: row.manager,
      openedAt: row.opened_at,
      complianceScore: row.compliance_score,
      integrationPhase: row.integration_phase,
    })) ?? locations
  );
}

export async function getTrainingData(): Promise<{
  records: TrainingRecord[];
  monthlyReview: MonthlyReviewChecklist;
}> {
  if (!hasSupabaseEnv()) return { records: staffTraining, monthlyReview: monthlyManagerReview };
  const supabase = await createClient();
  if (!supabase) return { records: staffTraining, monthlyReview: monthlyManagerReview };

  const [{ data: trainingRows }, { data: reviewRow }] = await Promise.all([
    supabase.from("staff_training").select("*").order("due_date", { ascending: true }),
    supabase
      .from("monthly_reviews")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle(),
  ]);

  return {
    records:
      trainingRows?.map((row) => ({
        id: row.id,
        employeeName: row.employee_name,
        role: row.role,
        location: row.location,
        assignedTraining: row.assigned_training,
        dueDate: row.due_date,
        completedAt: row.completed_at ?? undefined,
      })) ?? staffTraining,
    monthlyReview: reviewRow
      ? {
          id: reviewRow.id,
          manager: reviewRow.manager,
          location: reviewRow.location,
          month: reviewRow.month,
          checks: reviewRow.checks,
          notes: reviewRow.notes ?? undefined,
        }
      : monthlyManagerReview,
  };
}

export async function getIncidentData(): Promise<{
  incidents: IncidentRecord[];
  timeline: IncidentTimelineEvent[];
}> {
  if (!hasSupabaseEnv()) return { incidents, timeline: incidentTimeline };
  const supabase = await createClient();
  if (!supabase) return { incidents, timeline: incidentTimeline };

  const [{ data: incidentRows }, { data: timelineRows }] = await Promise.all([
    supabase.from("incidents").select("*").order("discovered_at", { ascending: false }),
    supabase.from("incident_timeline").select("*").order("timestamp", { ascending: true }),
  ]);

  return {
    incidents:
      incidentRows?.map((row) => ({
        id: row.id,
        organizationId: row.organization_id,
        title: row.title,
        severity: row.severity,
        discoveredAt: row.discovered_at,
        status: row.status,
        summary: row.summary,
      })) ?? incidents,
    timeline:
      timelineRows?.map((row) => ({
        id: row.id,
        incidentId: row.incident_id,
        timestamp: row.timestamp,
        actor: row.actor,
        note: row.note,
      })) ?? incidentTimeline,
  };
}

export async function getReports(): Promise<ComplianceReportSummary[]> {
  if (!hasSupabaseEnv()) return complianceReports;
  const supabase = await createClient();
  if (!supabase) return complianceReports;

  const { data } = await supabase.from("compliance_reports").select("*").order("generated_at", { ascending: false });
  return (
    data?.map((row) => ({
      id: row.id,
      periodLabel: row.period_label,
      generatedAt: row.generated_at,
      generatedBy: row.generated_by,
      score: row.score,
      highlights: row.highlights,
    })) ?? complianceReports
  );
}
