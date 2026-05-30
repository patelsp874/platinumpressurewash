import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Page-wide floating beach-water atmosphere. Fixed to the viewport, behind
 * everything, pointer-transparent. Sky + aqua glows that feel like sunlit water.
 */
export function AmbientBackground({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none fixed inset-0 -z-10 overflow-hidden",
        className,
      )}
    >
      <div className="absolute -top-32 left-1/4 h-[520px] w-[520px] rounded-full bg-aqua-300/35 blur-[140px] dark:bg-aqua-400/20" />
      <div className="absolute top-1/3 -right-24 h-[480px] w-[480px] rounded-full bg-royal-300/30 blur-[140px] dark:bg-royal-500/20" />
      <div className="absolute -bottom-20 left-0 h-[600px] w-[600px] rounded-full bg-royal-400/25 blur-[160px] dark:bg-royal-600/20" />
      <div className="absolute bottom-1/4 right-1/4 h-[400px] w-[400px] rounded-full bg-aqua-200/30 blur-[130px] dark:bg-aqua-700/15" />
    </div>
  );
}
