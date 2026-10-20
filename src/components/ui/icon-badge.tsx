import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type IconBadgeProps = { icon: LucideIcon; className?: string };

/** Reacts to a parent with the `group` class. */
export function IconBadge({ icon: Icon, className }: IconBadgeProps) {
  return (
    <span
      className={cn(
        "bg-brand-soft text-brand group-hover:bg-brand grid size-14 place-items-center rounded-2xl transition-colors duration-300 group-hover:text-white",
        className,
      )}
    >
      <Icon aria-hidden className="size-1/2" />
    </span>
  );
}
