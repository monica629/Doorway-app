import { getDashboardData } from "@/lib/data";
import { PageHeader } from "@/components/page-header";
import { WhyThisMatters } from "@/components/why-this-matters";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { HealthScoreCard } from "@/components/dashboard/health-score-card";
import { StatusCardGrid } from "@/components/dashboard/status-card-grid";
import { UpcomingAlertsCard } from "@/components/dashboard/upcoming-alerts-card";

export default async function DashboardPage() {
  const dashboard = await getDashboardData();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Operational Cybersecurity Dashboard"
        description="Track every digital doorway across access, vendors, locations, AI use, training, and incident response."
      />

      <WhyThisMatters>
        A clear operational view helps leadership spot weak points early, assign ownership, and
        prevent disruption to patient care and revenue operations.
      </WhyThisMatters>

      <div className="grid gap-4 xl:grid-cols-[2fr_1fr]">
        <HealthScoreCard score={dashboard.healthScore} />
        <UpcomingAlertsCard alerts={dashboard.alerts} />
      </div>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Domain Status</h2>
        <StatusCardGrid domains={dashboard.healthDomains} />
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Recent Activity</h2>
        <ActivityFeed initialActivity={dashboard.activity} />
      </section>
    </div>
  );
}
