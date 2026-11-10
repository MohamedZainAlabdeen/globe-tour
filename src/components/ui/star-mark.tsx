import { cn } from "@/lib/utils";

/** Eight-pointed star made of two squares, matching the pattern in globals.css. */
export function StarMark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={cn("size-3 fill-current", className)}
    >
      <rect x="4" y="4" width="16" height="16" />
      <rect x="4" y="4" width="16" height="16" transform="rotate(45 12 12)" />
    </svg>
  );
}
