import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  title: string;
  description?: string;
  eyebrow?: string;
  align?: "center" | "start";
  tone?: "light" | "dark";
  className?: string;
};

export function SectionHeading({
  title,
  description,
  eyebrow,
  align = "center",
  tone = "light",
  className,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        centered && "items-center text-center",
        className,
      )}
    >
      {eyebrow && (
        <span className="text-brand flex items-center gap-3 text-sm font-medium">
          <span aria-hidden className="bg-brand h-px w-8" />
          {eyebrow}
          {centered && <span aria-hidden className="bg-brand h-px w-8" />}
        </span>
      )}
      <h2
        className={cn(
          "font-display text-4xl leading-[1.4] font-bold md:text-5xl",
          tone === "dark" ? "text-white" : "text-ink-strong",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "max-w-2xl leading-loose md:text-lg",
            tone === "dark" ? "text-white/65" : "text-muted",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
