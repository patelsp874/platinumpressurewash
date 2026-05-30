import * as React from "react";
import Link, { type LinkProps } from "next/link";

import { Button, type buttonVariants } from "@/components/ui/button";
import type { VariantProps } from "class-variance-authority";

type ButtonStyleProps = VariantProps<typeof buttonVariants>;

export type LinkButtonProps = ButtonStyleProps & {
  href: LinkProps["href"];
  external?: boolean;
  prefetch?: LinkProps["prefetch"];
  className?: string;
  children: React.ReactNode;
  "aria-label"?: string;
};

/**
 * Thin wrapper that renders a shadcn Button rendering a Next Link (or anchor when external).
 * Replaces the verbose `<Button asChild><Link href=...>...</Link></Button>` pattern.
 */
export function LinkButton({
  href,
  external = false,
  prefetch,
  variant,
  size,
  className,
  children,
  ...rest
}: LinkButtonProps) {
  if (external || typeof href === "string" && /^(https?:|mailto:|tel:)/.test(href)) {
    return (
      <Button asChild variant={variant} size={size} className={className} {...rest}>
        <a
          href={typeof href === "string" ? href : "#"}
          target={external ? "_blank" : undefined}
          rel={external ? "noreferrer noopener" : undefined}
        >
          {children}
        </a>
      </Button>
    );
  }

  return (
    <Button asChild variant={variant} size={size} className={className} {...rest}>
      <Link href={href} prefetch={prefetch}>
        {children}
      </Link>
    </Button>
  );
}
