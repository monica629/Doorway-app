"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

type SwitchProps = Omit<React.ComponentProps<"input">, "type">;

function Switch({ className, ...props }: SwitchProps) {
  return (
    <label className="inline-flex cursor-pointer items-center">
      <input
        type="checkbox"
        className={cn(
          "peer sr-only",
          className,
        )}
        {...props}
      />
      <span className="h-6 w-11 rounded-full bg-muted transition-colors peer-checked:bg-primary peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2" />
      <span className="pointer-events-none absolute ml-1 h-4 w-4 rounded-full bg-background shadow transition-transform peer-checked:translate-x-5" />
    </label>
  );
}

export { Switch };
