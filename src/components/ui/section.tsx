import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { Container } from "./container";

type SectionProps = ComponentProps<"section"> & {
  tone?: "default" | "surface";
  spacing?: "default" | "none";
};

export function Section({
  tone = "default",
  spacing = "default",
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        spacing === "default" && "py-16 md:py-24",
        tone === "surface" && "bg-surface",
        className,
      )}
      {...props}
    >
      <Container>{children}</Container>
    </section>
  );
}
