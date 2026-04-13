import type { BaaGeneratorValues, DocumentGeneratorValues, DocumentType } from "@/lib/types";

const baseSection = `
1. Purpose
The parties enter this agreement to define responsibilities for protecting confidentiality,
integrity, and availability of sensitive operational and patient information handled through
Digital Doorways.

2. Safeguards
Each party will maintain administrative, technical, and physical safeguards appropriate to
the risk profile, including least privilege access controls, training, and incident response.

3. Incident Response
Both parties will cooperate in a timely manner to identify, contain, investigate, and report
security incidents, including breach notifications consistent with contractual obligations.
`;

type DocumentTemplate = {
  title: string;
  body: string;
};

export const templateByType: Record<DocumentType, DocumentTemplate> = {
  baa: {
    title: "Business Associate Agreement",
    body: `${baseSection}\n4. HIPAA Responsibilities\nBusiness Associate agrees to comply with applicable HIPAA Security and Privacy Rule obligations.`,
  },
  nda: {
    title: "Mutual Confidentiality Agreement",
    body: `${baseSection}\n4. Confidential Information\nNeither party may disclose Confidential Information except as authorized in writing.`,
  },
  vendor_access: {
    title: "Vendor Access Agreement",
    body: `${baseSection}\n4. Access Restrictions\nVendor access is limited to approved systems, approved users, and approved support windows.`,
  },
  security_policy: {
    title: "Security Policy",
    body: `${baseSection}\n4. Governance\nLeadership reviews security controls monthly and escalates unresolved gaps.`,
  },
  ai_policy: {
    title: "AI Use Policy",
    body: `${baseSection}\n4. AI Guardrails\nAI tools processing sensitive data require approved use cases, risk classification, and monitoring.`,
  },
};

export function createBaaBody(values: BaaGeneratorValues) {
  return `This Business Associate Agreement ("Agreement") is entered into as of ${values.effectiveDate}
by and between ${values.coveredEntity} ("Covered Entity") and ${values.vendorName} ("Business Associate").

Services Covered:
${values.servicesDescription}

Term:
This Agreement remains in effect for ${values.termYears} year(s), unless terminated earlier in accordance
with the underlying services agreement.

Breach Notification:
Business Associate will notify Covered Entity of any suspected or confirmed security incident impacting PHI
without unreasonable delay and no later than ${values.breachWindowHours} hours after discovery.

Jurisdiction:
This Agreement is governed by the laws of ${values.jurisdiction}.

Security Contact:
Primary security contact: ${values.securityContact}

Additional Clauses:
${values.customClauses?.trim() ? values.customClauses : "No additional custom clauses."}
`;
}

export function createGenericDocumentBody(values: DocumentGeneratorValues) {
  const template = templateByType[values.type];
  return `${values.title}

Effective Date: ${values.effectiveDate}
Party A: ${values.partyA}
Party B: ${values.partyB}

${template.body}

Custom Terms
${values.body}
`;
}

export function getDocumentTemplate(type: DocumentType) {
  return templateByType[type];
}
