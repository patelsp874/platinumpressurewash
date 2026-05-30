"use client";

import * as React from "react";
import { Star, Quote } from "lucide-react";

import { Section } from "@/components/shared";
import { Stagger, StaggerItem } from "@/components/motion";
import { Card } from "@/components/ui/card";

type Testimonial = {
  name: string;
  location: string;
  rating: number;
  text: string;
  service: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Marcus T.",
    location: "Tuscaloosa, AL",
    rating: 5,
    service: "Driveway & Walkway Cleaning",
    text: "I honestly couldn't believe the difference. My driveway had years of oil stains and grime — after they were done it looked brand new. Super professional, showed up on time, and cleaned up everything before they left. Will definitely be booking again.",
  },
  {
    name: "Jennifer R.",
    location: "Tuscaloosa, AL",
    rating: 5,
    service: "Full House Soft Wash",
    text: "Our siding had green algae buildup all along the back of the house. Platinum came out and took care of it in a couple hours. They were careful around our plants and the whole crew was respectful of our property. Highly recommend to anyone in the area.",
  },
  {
    name: "David & Lisa K.",
    location: "Tuscaloosa, AL",
    rating: 5,
    service: "Deck & Patio Cleaning",
    text: "We had them clean our deck and back patio before a family gathering and it made such a huge difference. The wood on our deck looks restored. Pricing was fair and they were easy to communicate with from start to finish. Great local business.",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={
            i < rating
              ? "h-4 w-4 fill-yellow-400 text-yellow-400"
              : "h-4 w-4 text-muted-foreground/30"
          }
        />
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <Section
      id="reviews"
      eyebrow="Reviews"
      title="What our customers say"
      description="Real feedback from Tuscaloosa homeowners and property owners we've worked with."
    >
      <Stagger
        stagger={0.08}
        amount={0.2}
        margin="-80px"
        className="grid gap-6 md:grid-cols-3"
      >
        {TESTIMONIALS.map((t) => (
          <StaggerItem key={t.name}>
            <Card className="relative flex h-full flex-col gap-5 border-border/60 bg-card/85 dark:bg-card/50 p-6 backdrop-blur-xl transition-colors hover:border-primary/40 sm:p-7">
              {/* Quote icon */}
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Quote className="h-4 w-4" />
              </div>

              {/* Stars */}
              <StarRating rating={t.rating} />

              {/* Review text */}
              <p className="flex-1 text-pretty text-sm leading-relaxed text-foreground/80">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Divider */}
              <div className="border-t border-border/60 pt-4">
                <p className="font-medium text-foreground">{t.name}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {t.location} &middot; {t.service}
                </p>
              </div>
            </Card>
          </StaggerItem>
        ))}
      </Stagger>

      <p className="mt-8 text-center text-xs text-muted-foreground/60">
        * Placeholder reviews — real customer testimonials coming soon.
      </p>
    </Section>
  );
}
