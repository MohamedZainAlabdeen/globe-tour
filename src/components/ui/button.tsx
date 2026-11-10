import type { ComponentProps, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowUpLeft } from "lucide-react";
import { AppLink } from "./app-link";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group inline-flex items-center justify-center gap-2 rounded-xl font-medium whitespace-nowrap transition-all duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60",
  {
    variants: {
      variant: {
        primary:
          "bg-brand text-white shadow-sm hover:bg-brand-hover hover:shadow-md",
        soft: "bg-brand-soft text-brand hover:bg-brand hover:text-white",
        accent: "bg-accent/10 text-accent hover:bg-accent hover:text-white",
        dark: "bg-ink-strong text-white hover:bg-ink",
        "outline-dark":
          "border border-ink-strong text-ink-strong hover:bg-ink-strong hover:text-white",
        outline:
          "border border-brand text-brand hover:bg-brand hover:text-white",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6",
        lg: "h-13 px-8 text-lg",
      },
      fullWidth: { true: "w-full" },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type ButtonProps = VariantProps<typeof buttonVariants> & {
  arrow?: boolean;
  className?: string;
  children: ReactNode;
} & (
    | ({ href: string } & Omit<
        ComponentProps<"a">,
        "href" | "className" | "children"
      >)
    | ({ href?: undefined } & Omit<
        ComponentProps<"button">,
        "className" | "children"
      >)
  );

/** Renders a link when `href` is set, otherwise a native button. */
export function Button({
  variant,
  size,
  fullWidth,
  arrow,
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(buttonVariants({ variant, size, fullWidth }), className);
  const content = (
    <>
      {children}
      {arrow && (
        <ArrowUpLeft
          aria-hidden
          className="size-4 transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </>
  );

  if (props.href !== undefined) {
    return (
      <AppLink className={classes} {...props}>
        {content}
      </AppLink>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  );
}
