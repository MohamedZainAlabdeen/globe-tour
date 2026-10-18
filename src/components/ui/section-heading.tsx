import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  title: string;
  description?: string;
  eyebrow?: string;
  align?: "center" | "start";
  className?: string;
};

export function SectionHeading({
  title,
  description,
  eyebrow,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {eyebrow && (
        <span className="bg-brand-soft text-brand rounded-full px-4 py-1 text-sm">
          {eyebrow}
        </span>
      )}
      <h2 className="font-cairo text-ink-strong text-3xl font-bold md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="text-muted max-w-2xl md:text-lg">{description}</p>
      )}
    </div>
  );
}
