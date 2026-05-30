"use client";

import * as React from "react";
import { CheckCircle2, Droplets, Gauge, type LucideIcon } from "lucide-react";

import { Section } from "@/components/shared";
import { Stagger, StaggerItem } from "@/components/motion";
import { Card } from "@/components/ui/card";

type Method = {
  icon: LucideIcon;
  name: string;
  tagline: string;
  description: string;
  bullets: string[];
  bestFor: string;
};

const METHODS: Method[] = [
  {
    icon: Gauge,
    name: "Pressure Washing",
    tagline: "High-pressure water for hard surfaces.",
    description:
      "Concentrated water pressure (1,700–3,000 PSI) strips embedded grime, oil, and algae from durable surfaces without chemicals.",
    bullets: [
      "Lifts ground-in dirt, rust, and oil stains",
      "Restores curb appeal in a single visit",
      "No detergents needed for most jobs",
      "Fast turnaround on driveways and walkways",
    ],
    bestFor: "Concrete, brick, stone, pavers, fences",
  },
  {
    icon: Droplets,
    name: "Soft Washing",
    tagline: "Low-pressure + biodegradable detergents.",
    description:
      "Gentle <500 PSI rinse paired with eco-safe cleaning agents that kill algae, mildew, and bacteria at the root — without damaging delicate surfaces.",
    bullets: [
      "Safe for painted and coated surfaces",
      "Kills algae and mildew at the spore",
      "Results last 4–6× longer than pressure alone",
      "Plant- and pet-safe detergents",
    ],
    bestFor: "Siding, roofs, stucco, painted wood, screens",
  },
];

export function Comparison() {
  return (
    <Section
      id="methods"
      eyebrow="Methods"
      title="The Right Method for Every Surface"
      description="Different surfaces call for different approaches. We choose the right method for the material — never the other way around."
    >
      <Stagger
        stagger={0.1}
        amount={0.2}
        margin="-80px"
        className="grid gap-6 md:grid-cols-2"
      >
        {METHODS.map((method) => (
          <StaggerItem key={method.name}>
            <Card className="flex h-full flex-col gap-6 border-border/60 bg-card/85 dark:bg-card/50 p-6 backdrop-blur-xl transition-colors hover:border-primary/40 sm:p-8">
              <div className="flex items-start gap-4">
                <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <method.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                    {method.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {method.tagline}
                  </p>
                </div>
              </div>

              <p className="text-pretty text-muted-foreground">
                {method.description}
              </p>

              <ul className="space-y-3">
                {method.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3 text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto rounded-lg border border-border/60 bg-background/40 px-4 py-3 text-sm">
                <span className="font-medium text-foreground">Best for:</span>{" "}
                <span className="text-muted-foreground">{method.bestFor}</span>
              </div>
            </Card>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
