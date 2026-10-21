import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "group border-ink/5 shadow-card rounded-3xl border bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl",
        className,
      )}
      {...props}
    />
  );
}
