"use client";

import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: {
    padding: 36,
    fontSize: 11,
    fontFamily: "Helvetica",
    lineHeight: 1.5,
  },
  title: {
    fontSize: 18,
    marginBottom: 10,
    fontWeight: 700,
  },
  subtitle: {
    fontSize: 10,
    marginBottom: 18,
    color: "#4b5563",
  },
  sectionTitle: {
    marginTop: 12,
    marginBottom: 6,
    fontSize: 12,
    fontWeight: 700,
  },
  body: {
    whiteSpace: "pre-wrap",
  },
  signatureGrid: {
    marginTop: 28,
    flexDirection: "row",
    gap: 18,
  },
  signatureBox: {
    flex: 1,
    borderTopWidth: 1,
    borderTopColor: "#1f2937",
    paddingTop: 6,
    fontSize: 10,
  },
});

export interface DocumentPdfInput {
  title: string;
  typeLabel?: string;
  subtitle?: string;
  effectiveDate: string;
  partyA?: string;
  partyB?: string;
  body?: string;
  sections?: { heading: string; content: string }[];
  footerNote?: string;
}

export function DocumentPdf({
  title,
  typeLabel,
  subtitle,
  effectiveDate,
  partyA,
  partyB,
  body,
  sections,
  footerNote,
}: DocumentPdfInput) {
  const subtitleText = subtitle ?? `${typeLabel ?? "Generated Document"} · Effective ${effectiveDate}`;

  return (
    <Document>
      <Page size="LETTER" style={styles.page}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitleText}</Text>

        {partyA || partyB ? (
          <>
            <Text style={styles.sectionTitle}>Parties</Text>
            {partyA ? <Text>{partyA}</Text> : null}
            {partyB ? <Text>{partyB}</Text> : null}
          </>
        ) : null}

        {sections?.length ? (
          sections.map((section) => (
            <View key={section.heading}>
              <Text style={styles.sectionTitle}>{section.heading}</Text>
              <Text style={styles.body}>{section.content}</Text>
            </View>
          ))
        ) : (
          <>
            <Text style={styles.sectionTitle}>Agreement Terms</Text>
            <Text style={styles.body}>{body ?? ""}</Text>
          </>
        )}

        {partyA || partyB ? (
          <View style={styles.signatureGrid}>
            <View style={styles.signatureBox}>
              <Text>Authorized Signature — {partyA ?? "Party A"}</Text>
            </View>
            <View style={styles.signatureBox}>
              <Text>Authorized Signature — {partyB ?? "Party B"}</Text>
            </View>
          </View>
        ) : null}

        {footerNote ? <Text style={styles.subtitle}>{footerNote}</Text> : null}
      </Page>
    </Document>
  );
}
