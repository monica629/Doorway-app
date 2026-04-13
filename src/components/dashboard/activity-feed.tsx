"use client";

import { formatDistanceToNow } from "date-fns";
import { Clock3 } from "lucide-react";

import { useRealtimeActivity } from "@/hooks/use-realtime-activity";
import type { ActivityEvent } from "@/lib/types";

type ActivityFeedProps = {
  initialActivity: ActivityEvent[];
};

export function ActivityFeed({ initialActivity }: ActivityFeedProps) {
  const activity = useRealtimeActivity(initialActivity);

  return (
    <div className="space-y-4">
      {activity.map((event) => (
        <div key={event.id} className="rounded-lg border bg-background p-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-medium">
                {event.actor} · {event.action}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{event.detail}</p>
            </div>
            <div className="inline-flex items-center gap-1 text-xs text-muted-foreground">
              <Clock3 className="size-3.5" />
              {formatDistanceToNow(new Date(event.timestamp), { addSuffix: true })}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
