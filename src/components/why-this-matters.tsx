import { Info } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface WhyThisMattersProps {
  title?: string;
  children: React.ReactNode;
}

export function WhyThisMatters({
  title = "Why this matters",
  children,
}: WhyThisMattersProps) {
  return (
    <Card className="border-blue-100 bg-blue-50/60">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-sm font-semibold text-blue-800">
          <Info className="h-4 w-4" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="text-sm leading-relaxed text-blue-900/90">
        {children}
      </CardContent>
    </Card>
  );
}
