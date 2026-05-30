import * as React from "react";

import { cn } from "@/lib/utils";

const SIZE_PADDING: Record<NonNullable<SectionProps["size"]>, string> = {
  sm: "py-10 sm:py-12 lg:py-14",
  md: "py-14 sm:py-18 lg:py-20",
  lg: "py-20 sm:py-24 lg:py-28",
};

const HEADER_ALIGN: Record<NonNullable<SectionProps["align"]>, string> = {
  left: "text-left",
  center: "mx-auto text-center",
};

const VARIANT_BG: Record<NonNullable<SectionProps["variant"]>, string> = {
  default: "",
  tinted: "bg-secondary/40 dark:bg-card/30",
};

export type SectionProps = React.HTMLAttributes<HTMLElement> & {
  /**
   * Anchor id, e.g. "services" — used by hash links.
   */
  id?: string;
  /**
   * Small label above the title (often a brand-colored eyebrow).
   */
  eyebrow?: React.ReactNode;
  title?: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  size?: "sm" | "md" | "lg";
  /**
   * Surface variant — `tinted` applies a subtle alternating background tint
   * to break up long single-page scrolls.
   */
  variant?: "default" | "tinted";
  /**
   * When true (default), wraps children in a centered max-w container with horizontal padding.
   */
  container?: boolean;
  /**
   * className applied to the inner container (not the outer <section>).
   */
  innerClassName?: string;
  /**
   * className applied to the header block.
   */
  headerClassName?: string;
};

export function Section({
  id,
  eyebrow,
  title,
  description,
  align = "center",
  size = "md",
  variant = "default",
  container = true,
  className,
  innerClassName,
  headerClassName,
  children,
  ...rest
}: SectionProps) {
  const hasHeader = Boolean(eyebrow || title || description);

  return (
    <section
      id={id}
      className={cn(
        "relative isolate",
        SIZE_PADDING[size],
        VARIANT_BG[variant],
        className,
      )}
      {...rest}
    >
      <div
        className={cn(
          container && "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8",
          innerClassName,
        )}
      >
        {hasHeader && (
          <header
            className={cn(
              "mb-10 max-w-2xl sm:mb-12",
              HEADER_ALIGN[align],
              headerClassName,
            )}
          >
            {eyebrow && (
              <div className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                {eyebrow}
              </div>
            )}
            {title && (
              <h2 className="text-balance text-3xl font-semibold leading-[1.15] tracking-tight sm:text-4xl lg:text-[2.75rem]">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground sm:text-lg">
                {description}
              </p>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
