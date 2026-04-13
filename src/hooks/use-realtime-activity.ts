"use client";

import { useEffect, useState } from "react";

import { createClient } from "@/lib/supabase/client";
import { hasSupabaseEnv } from "@/lib/supabase/env";
import type { ActivityEvent } from "@/lib/types";

export function useRealtimeActivity(initialActivity: ActivityEvent[]) {
  const [activity, setActivity] = useState(initialActivity);

  useEffect(() => {
    if (!hasSupabaseEnv()) {
      return;
    }

    const supabase = createClient();
    if (!supabase) {
      return;
    }

    const channel = supabase
      .channel("activity-feed")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "activity_events" },
        (payload) => {
          const record = payload.new as {
            id: string;
            organization_id: string;
            actor: string;
            action: string;
            detail: string;
            timestamp: string;
          };

          setActivity((previous) => [
            {
              id: record.id,
              organizationId: record.organization_id,
              actor: record.actor,
              action: record.action,
              detail: record.detail,
              timestamp: record.timestamp,
            },
            ...previous,
          ]);
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return activity;
}
