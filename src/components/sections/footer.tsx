import * as React from "react";
import Link from "next/link";
import { Droplets, Phone, User } from "lucide-react";

import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
} from "@/components/icons/social";
import { cn } from "@/lib/utils";

const QUICK_LINKS = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Previous Jobs" },
  { href: "#methods", label: "Methods" },
  { href: "#memberships", label: "Memberships" },
  { href: "#contact", label: "Contact" },
];

const SOCIALS = [
  { href: null, label: "Instagram", Icon: InstagramIcon },
  { href: null, label: "Facebook", Icon: FacebookIcon },
  { href: null, label: "TikTok", Icon: TikTokIcon },
];

export function Footer() {
  return (
    <footer
      id="contact"
      className="mt-auto border-t border-border/60 bg-background/60 backdrop-blur-xl"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand + socials */}
          <div className="md:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2">
              <Droplets className="h-6 w-6 text-primary" />
              <span className="text-lg font-semibold tracking-tight">
                Platinum Pressure Wash
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              Premium exterior surface restoration for homes and businesses.
              Insured, locally owned, obsessive about results.
            </p>

            <div className="mt-6 flex items-center gap-2">
              {SOCIALS.map(({ href, label, Icon }) => (
                <SocialLink
                  key={label}
                  href={href}
                  label={label}
                  icon={<Icon className="h-4 w-4" />}
                />
              ))}
            </div>
            <p className="mt-2 text-xs text-muted-foreground/60">Social links coming soon.</p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-semibold tracking-wide uppercase text-foreground">
              Explore
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold tracking-wide uppercase text-foreground">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="inline-flex items-center gap-2 text-foreground">
                <User className="h-4 w-4 text-primary" />
                Cole Seebeck
              </li>
              <li>
                <a
                  href="tel:+12059087466"
                  className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Phone className="h-4 w-4" />
                  (205) 908-7466
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} Platinum Pressure Wash. All rights
            reserved.
          </p>
          <p>Licensed &amp; insured.</p>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  label,
  icon,
  className,
}: {
  href: string | null;
  label: string;
  icon: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      aria-label={label}
      title={`${label} — coming soon`}
      className={cn(
        "inline-flex h-9 w-9 cursor-default items-center justify-center rounded-lg border border-border/60 bg-card/85 dark:bg-card/50 text-muted-foreground/40 backdrop-blur-xl",
        className,
      )}
    >
      {icon}
    </span>
  );
}
