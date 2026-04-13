import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";

import { formatDate } from "@/lib/format";
import type { ComplianceReportSummary, HealthDomain } from "@/lib/types";

const styles = StyleSheet.create({
  page: {
    padding: 28,
    fontFamily: "Helvetica",
    color: "#0f172a",
  },
  title: {
    fontSize: 18,
    fontWeight: 700,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 10,
    color: "#475569",
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: 700,
    marginBottom: 8,
  },
  domainGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 16,
  },
  domainCard: {
    width: "48%",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 6,
    padding: 8,
  },
  domainScore: {
    fontSize: 16,
    fontWeight: 700,
    marginTop: 4,
  },
  listItem: {
    fontSize: 10,
    marginBottom: 4,
  },
});

export function ComplianceSummaryPdf({
  orgName,
  generatedAt,
  report,
  domains,
}: {
  orgName: string;
  generatedAt: string;
  report: ComplianceReportSummary;
  domains: HealthDomain[];
}) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>Compliance Readiness Summary</Text>
        <Text style={styles.subtitle}>
          {orgName} · {report.periodLabel} · Generated {formatDate(generatedAt)}
        </Text>

        <Text style={styles.sectionTitle}>Domain Readiness Scores</Text>
        <View style={styles.domainGrid}>
          {domains.map((domain) => (
            <View key={domain.key} style={styles.domainCard}>
              <Text>{domain.label}</Text>
              <Text style={styles.domainScore}>{domain.score}/100</Text>
              <Text style={{ fontSize: 9, color: "#475569" }}>{domain.description}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Executive Highlights</Text>
        {report.highlights.map((highlight) => (
          <Text key={highlight} style={styles.listItem}>
            • {highlight}
          </Text>
        ))}
      </Page>
    </Document>
  );
}
