"use client";

import * as React from "react";
import { Home, Building2, Trees, Car, AppWindow, Umbrella, MapPin } from "lucide-react";

import { Section, FeatureCard } from "@/components/shared";
import { Stagger, StaggerItem } from "@/components/motion";

const SERVICES = [
  {
    icon: Home,
    title: "Residential Washing",
    body: "Siding, roofs, driveways, walkways, and patios — soft-wash safe for any surface.",
  },
  {
    icon: Building2,
    title: "Commercial Properties",
    body: "Storefronts, parking lots, dumpster pads, and routine maintenance plans.",
  },
  {
    icon: Trees,
    title: "Decks & Fences",
    body: "Wood, vinyl, or chain link — we remove dirt, mold, and weathering to bring your deck and fence back to life.",
  },
  {
    icon: Car,
    title: "Concrete & Driveways",
    body: "Hot-water surface cleaning for oil stains, rust, and ground-in dirt.",
  },
  {
    icon: AppWindow,
    title: "Window Cleaning",
    body: "Streak-free window cleaning for homes and commercial buildings — inside, outside, and hard-to-reach panes.",
  },
  {
    icon: Umbrella,
    title: "Patio & Paver Cleaning",
    body: "Restore your outdoor living spaces — patios, pavers, and pool decks cleaned to look brand new.",
  },
  {
    icon: MapPin,
    title: "Sidewalk & Curb Cleaning",
    body: "Clean entrances and curbs for homes, HOAs, and neighborhoods — great for boosting curb appeal.",
  },
];

export function Services() {
  return (
    <Section
      id="services"
      eyebrow="Services"
      title="What we clean"
      description="End-to-end exterior surface care, tailored to the substrate and the season."
    >
      <Stagger
        stagger={0.08}
        amount={0.2}
        margin="-80px"
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {SERVICES.map((service) => (
          <StaggerItem key={service.title}>
            <FeatureCard
              icon={service.icon}
              title={service.title}
              description={service.body}
            />
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
