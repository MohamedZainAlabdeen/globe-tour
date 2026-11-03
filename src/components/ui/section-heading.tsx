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
      <h2 className="font-display text-ink-strong text-4xl leading-[1.4] font-bold md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="text-muted max-w-2xl leading-loose md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
