import { WandSparkles } from "lucide-react";

import { getDocuments } from "@/lib/data";
import { DocumentGenerator } from "@/components/documents/document-generator";
import { PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { WhyThisMatters } from "@/components/why-this-matters";

export default async function DocumentsPage() {
  const documents = await getDocuments();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Document Generator"
        description="Build polished, editable cybersecurity and compliance documents in minutes."
      />

      <WhyThisMatters>
        Standardized agreements and policies reduce risk, speed approvals, and make each location
        operationally consistent.
      </WhyThisMatters>

      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <DocumentGenerator />

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <WandSparkles className="size-4 text-primary" />
              Recent generated documents
            </CardTitle>
            <CardDescription>Track what has been produced and by whom.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {documents.map((doc) => (
              <div key={doc.id} className="rounded-lg border p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-medium">{doc.title}</p>
                  <Badge variant="outline">{doc.type}</Badge>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  Effective {new Date(doc.effectiveDate).toLocaleDateString()} · {doc.version}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
