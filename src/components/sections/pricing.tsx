"use client";

import * as React from "react";
import { ArrowRight, Check, Sparkles } from "lucide-react";

import { Section } from "@/components/shared";
import { Stagger, StaggerItem } from "@/components/motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { dispatchOpenQuote } from "@/components/sections/quote-dialog";
import { cn } from "@/lib/utils";

type Tier = {
  name: string;
  planValue: "essential" | "premium" | "platinum";
  tagline: string;
  price: string;
  period: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
};

const TIERS: Tier[] = [
  {
    name: "Essential",
    planValue: "essential",
    tagline: "One-time visit, hard surfaces.",
    price: "$89",
    period: "per visit",
    features: [
      "Driveway + front walkway",
      "Hot-water surface cleaner",
      "Spot stain treatment",
      "Pre + post photos",
    ],
    cta: "Book Essential",
  },
  {
    name: "Premium",
    planValue: "premium",
    tagline: "Full property refresh.",
    price: "$179",
    period: "per visit",
    features: [
      "Full-house soft wash (siding)",
      "Driveway + concrete cleaning",
      "Walkways, patios, decks",
      "Window-rinse touchup",
      "Eco-safe detergents",
    ],
    cta: "Choose Premium",
    highlighted: true,
  },
  {
    name: "Platinum",
    planValue: "platinum",
    tagline: "Year-round care membership.",
    price: "$129",
    period: "per month",
    features: [
      "Quarterly full-property service",
      "Priority scheduling",
      "Roof + gutter rinse included",
      "Free spot-clean emergency visits",
      "Locked-in annual pricing",
    ],
    cta: "Join Platinum",
  },
];

export function Pricing() {
  return (
    <Section
      id="memberships"
      eyebrow="Memberships"
      title="Pick a care plan"
      description="One-time visits or year-round protection — every plan includes insured crews, eco-safe detergents, and a satisfaction guarantee."
    >
      <Stagger
        stagger={0.08}
        amount={0.2}
        margin="-80px"
        className="grid gap-y-10 gap-x-6 pt-4 md:grid-cols-3 md:gap-y-6"
      >
        {TIERS.map((tier) => (
          <StaggerItem key={tier.name}>
            <Card
              className={cn(
                "relative flex h-full flex-col gap-6 overflow-visible border-border/60 bg-card/85 dark:bg-card/50 p-6 backdrop-blur-xl transition-all sm:p-8",
                tier.highlighted &&
                  "border-primary/60 bg-card/95 ring-1 ring-primary/40 shadow-2xl shadow-royal-500/20 dark:bg-card/70 dark:shadow-royal-700/30 lg:-translate-y-2",
              )}
            >
              {tier.highlighted && (
                <div className="pointer-events-none absolute -top-3.5 left-1/2 z-10 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/25 bg-gradient-to-r from-aqua-500 via-royal-500 to-royal-600 px-4 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-white shadow-lg shadow-royal-500/40">
                    <Sparkles className="h-3 w-3" />
                    Most Popular
                  </span>
                </div>
              )}

              <div>
                <h3 className="text-xl font-semibold tracking-tight">
                  {tier.name}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {tier.tagline}
                </p>
              </div>

              <div className="flex flex-col gap-0.5">
                <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Starting from</p>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-semibold tracking-tight sm:text-5xl">
                  {tier.price}
                </span>
                <span className="text-sm text-muted-foreground">
                  {tier.period}
                </span>
              </div>
              </div>

              <ul className="space-y-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <span
                      className={cn(
                        "mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                        tier.highlighted
                          ? "bg-primary text-primary-foreground"
                          : "bg-primary/10 text-primary",
                      )}
                    >
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    <span className="text-foreground/90">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-2">
                {tier.highlighted ? (
                  <button
                    type="button"
                    onClick={() => dispatchOpenQuote(tier.planValue)}
                    className={cn(
                      "group/cta relative inline-flex h-12 w-full shrink-0 items-center justify-center gap-2 overflow-hidden rounded-lg px-6 font-medium text-white shadow-lg shadow-royal-700/20",
                      "bg-gradient-to-r from-royal-700 via-royal-600 to-royal-500",
                      "ring-1 ring-inset ring-white/15",
                      "transition-[transform,box-shadow,filter] duration-300",
                      "hover:shadow-royal-700/40 hover:brightness-110 active:translate-y-px",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                    )}
                  >
                    <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover/cta:translate-x-full" />
                    <span className="relative z-10">{tier.cta}</span>
                    <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover/cta:translate-x-0.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => dispatchOpenQuote(tier.planValue)}
                    className={cn(
                      "inline-flex h-11 w-full items-center justify-center rounded-lg border border-border bg-background px-6 text-sm font-medium transition-colors",
                      "hover:bg-muted hover:text-foreground",
                      "dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                    )}
                  >
                    {tier.cta}
                  </button>
                )}
              </div>
            </Card>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
