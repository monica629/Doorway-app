import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";

import { formatDate } from "@/lib/format";
import type { VendorRecord } from "@/lib/types";

const styles = StyleSheet.create({
  page: {
    padding: 28,
    fontSize: 10,
    color: "#0f172a",
    fontFamily: "Helvetica",
  },
  title: {
    fontSize: 17,
    fontWeight: 700,
    marginBottom: 4,
  },
  subtitle: {
    color: "#475569",
    marginBottom: 16,
  },
  headerRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderColor: "#e2e8f0",
    paddingBottom: 6,
    marginBottom: 6,
  },
  row: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderColor: "#f1f5f9",
    paddingVertical: 6,
  },
  colVendor: { width: "33%" },
  colStatus: { width: "18%" },
  colExpiry: { width: "22%" },
  colRisk: { width: "12%" },
  colOwner: { width: "15%" },
  h: { fontWeight: 700 },
});

export function BaaStatusReportPdf({
  orgName,
  generatedAt,
  vendors,
}: {
  orgName: string;
  generatedAt: string;
  vendors: VendorRecord[];
}) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>BAA Status Report</Text>
        <Text style={styles.subtitle}>
          {orgName} · Generated {formatDate(generatedAt)}
        </Text>
        <View style={styles.headerRow}>
          <Text style={[styles.colVendor, styles.h]}>Vendor</Text>
          <Text style={[styles.colStatus, styles.h]}>BAA Status</Text>
          <Text style={[styles.colExpiry, styles.h]}>Expires</Text>
          <Text style={[styles.colRisk, styles.h]}>Risk</Text>
          <Text style={[styles.colOwner, styles.h]}>Contact</Text>
        </View>
        {vendors.map((vendor) => (
          <View key={vendor.id} style={styles.row}>
            <Text style={styles.colVendor}>{vendor.name}</Text>
            <Text style={styles.colStatus}>{vendor.baaStatus}</Text>
            <Text style={styles.colExpiry}>{formatDate(vendor.baaExpiresAt)}</Text>
            <Text style={styles.colRisk}>{vendor.riskLevel}</Text>
            <Text style={styles.colOwner}>{vendor.contactName}</Text>
          </View>
        ))}
      </Page>
    </Document>
  );
}
