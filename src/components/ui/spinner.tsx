import { LoaderCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export function Spinner({ className }: { className?: string }) {
  return (
    <LoaderCircle
      role="status"
      aria-label="جارٍ التحميل"
      className={cn("text-brand size-6 animate-spin", className)}
    />
  );
}
