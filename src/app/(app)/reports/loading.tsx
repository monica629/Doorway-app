import { Card, CardContent } from "@/components/ui/card";

export default function ReportsLoading() {
  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="h-28 animate-pulse" />
      </Card>
      <Card>
        <CardContent className="h-28 animate-pulse" />
      </Card>
      <Card>
        <CardContent className="h-72 animate-pulse" />
      </Card>
    </div>
  );
}
