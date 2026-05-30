"use client";

import * as React from "react";
import Image from "next/image";
import { Phone } from "lucide-react";

import { Navbar } from "@/components/shared";
import { dispatchOpenQuote } from "@/components/sections/quote-dialog";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#memberships", label: "Memberships" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <Navbar
      brand="Platinum Pressure Wash"
      brandIcon={
        <Image
          src="/logo.png"
          alt="Platinum Pressure Wash logo"
          width={80}
          height={80}
          priority
          className="h-9 w-9 object-contain sm:h-10 sm:w-10"
        />
      }
      links={NAV_LINKS}
      phone="(205) 908-7466"
      cta={{
        label: "Get a Quote",
        onClick: () => dispatchOpenQuote(),
      }}
    />
  );
}
