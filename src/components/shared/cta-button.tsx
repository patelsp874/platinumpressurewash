import * as React from "react";
import Link, { type LinkProps } from "next/link";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

const SIZE: Record<NonNullable<CtaButtonProps["size"]>, string> = {
  sm: "h-10 px-5 text-sm",
  md: "h-12 px-6 text-base",
  lg: "h-14 px-8 text-base sm:text-lg",
};

export type CtaButtonProps = {
  /** Navigate to this URL. Mutually exclusive with `onClick`. */
  href?: LinkProps["href"];
  /** Click handler. When provided, renders a <button> instead of a <Link>. */
  onClick?: () => void;
  external?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
  /** Hide the trailing arrow icon. */
  hideArrow?: boolean;
  children: React.ReactNode;
};

/**
 * Premium gradient CTA — royal-blue gradient, subtle silver ring,
 * animated arrow icon, soft lift on hover. Use for hero / primary
 * conversion buttons.
 */
export function CtaButton({
  href,
  onClick,
  external = false,
  size = "md",
  className,
  hideArrow = false,
  children,
}: CtaButtonProps) {
  const classes = cn(
    "group/cta relative inline-flex shrink-0 items-center justify-center gap-2 overflow-hidden rounded-lg font-medium text-white shadow-lg shadow-royal-700/30",
    "bg-gradient-to-r from-royal-700 via-royal-600 to-royal-500",
    "ring-1 ring-inset ring-white/15",
    "transition-[transform,box-shadow,filter] duration-300 ease-out",
    "hover:-translate-y-0.5 hover:shadow-xl hover:shadow-royal-600/40 hover:brightness-110",
    "active:translate-y-0 active:brightness-100",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    SIZE[size],
    className,
  );

  const inner = (
    <>
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover/cta:translate-x-full" />
      <span className="relative z-10">{children}</span>
      {!hideArrow && (
        <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover/cta:translate-x-0.5" />
      )}
    </>
  );

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={classes}>
        {inner}
      </button>
    );
  }

  if (
    external ||
    (typeof href === "string" && /^(https?:|mailto:|tel:)/.test(href))
  ) {
    return (
      <a
        href={typeof href === "string" ? href : "#"}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer noopener" : undefined}
        className={classes}
      >
        {inner}
      </a>
    );
  }

  if (href !== undefined) {
    return (
      <Link href={href} className={classes}>
        {inner}
      </Link>
    );
  }

  // Fallback: no href, no onClick — render a no-op button.
  return (
    <button type="button" className={classes}>
      {inner}
    </button>
  );
}
