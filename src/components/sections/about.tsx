"use client";

import * as React from "react";
import { BadgeCheck, Droplets, MapPin, ShieldCheck } from "lucide-react";

import { Section } from "@/components/shared";
import { Stagger, StaggerItem } from "@/components/motion";
import { Card } from "@/components/ui/card";

const STATS = [
  {
    icon: ShieldCheck,
    value: "Licensed & Insured",
    label: "Fully covered",
  },
  {
    icon: MapPin,
    value: "Local",
    label: "Tuscaloosa owned",
  },
  {
    icon: Droplets,
    value: "Soft Wash",
    label: "Safe for all surfaces",
  },
  {
    icon: BadgeCheck,
    value: "Free Quotes",
    label: "No obligation",
  },
];

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="Built on hard work and honest service."
      description="Platinum Pressure Wash is a locally owned pressure washing business serving Tuscaloosa. We specialize in pressure washing and soft washing for driveways, homes, decks, and more. We treat every property like our own and take pride in doing the job right."
    >
      <Stagger
        stagger={0.08}
        amount={0.2}
        margin="-80px"
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {STATS.map((stat) => (
          <StaggerItem key={stat.label}>
            <Card className="h-full border-border/60 bg-card/85 dark:bg-card/50 p-6 backdrop-blur-xl transition-colors hover:border-primary/40">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <stat.icon className="h-5 w-5" />
              </div>
              <div className="text-2xl font-semibold tracking-tight sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-muted-foreground">
                {stat.label}
              </div>
            </Card>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
