"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

export type NavLink = {
  href: string;
  label: string;
};

/**
 * The CTA button can either navigate (href) or trigger a handler (onClick).
 * onClick takes precedence if both are provided.
 */
export type NavCta = {
  label: string;
  href?: string;
  onClick?: () => void;
};

export type NavbarProps = {
  brand: React.ReactNode;
  brandHref?: string;
  /**
   * Rendered icon element (e.g. `<Droplets className="h-6 w-6 text-primary" />`).
   * Must be a ReactNode so this client component can accept it from Server Components.
   */
  brandIcon?: React.ReactNode;
  links?: NavLink[];
  cta?: NavCta;
  phone?: string;
  showThemeToggle?: boolean;
  className?: string;
};

export function Navbar({
  brand,
  brandHref = "/",
  brandIcon,
  links = [],
  cta,
  phone,
  showThemeToggle = true,
  className,
}: NavbarProps) {
  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b border-border/40 bg-background/70 backdrop-blur-xl",
        "animate-in fade-in slide-in-from-top-2 duration-700",
        className,
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href={brandHref} className="flex items-center gap-2">
          {brandIcon}
          <span className="text-base font-semibold tracking-tight sm:text-lg">
            {brand}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {links.map((link) => (
            <Button key={link.href} asChild variant="ghost" size="sm">
              <Link href={link.href}>{link.label}</Link>
            </Button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {showThemeToggle && <ThemeToggle />}

          {phone && (
            <a
              href={`tel:${phone.replace(/\D/g, "")}`}
              className="hidden items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-primary md:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 text-primary" />
              {phone}
            </a>
          )}

          {cta &&
            (cta.onClick ? (
              <Button
                size="sm"
                onClick={cta.onClick}
                className="hidden md:inline-flex"
              >
                {cta.label}
              </Button>
            ) : cta.href ? (
              <Button asChild size="sm" className="hidden md:inline-flex">
                <Link href={cta.href}>{cta.label}</Link>
              </Button>
            ) : null)}

          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2">
                  {brandIcon}
                  {brand}
                </SheetTitle>
              </SheetHeader>
              <div className="mt-6 flex flex-col gap-2 px-4">
                {links.map((link) => (
                  <Button
                    key={link.href}
                    asChild
                    variant="ghost"
                    className="justify-start"
                  >
                    <Link href={link.href}>{link.label}</Link>
                  </Button>
                ))}
                {cta &&
                  (cta.onClick ? (
                    <Button onClick={cta.onClick} className="mt-4">
                      {cta.label}
                    </Button>
                  ) : cta.href ? (
                    <Button asChild className="mt-4">
                      <Link href={cta.href}>{cta.label}</Link>
                    </Button>
                  ) : null)}
                {phone && (
                  <a
                    href={`tel:${phone.replace(/\D/g, "")}`}
                    className="mt-2 inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium text-foreground transition-colors hover:text-primary"
                  >
                    <Phone className="h-4 w-4 text-primary" />
                    {phone}
                  </a>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
