"use client";

import * as React from "react";
import Image from "next/image";

import { Section } from "@/components/shared";
import { Stagger, StaggerItem } from "@/components/motion";

type Job = {
  slug: string;
  tag: string;
  caption: string;
  src: string;
};

const JOBS: Job[] = [
  {
    slug: "job-1",
    tag: "Recent Work",
    caption: "Tuscaloosa property — professional surface cleaning",
    src: "/pics/pic 1.jpg",
  },
  {
    slug: "job-2",
    tag: "Recent Work",
    caption: "Tuscaloosa property — professional surface cleaning",
    src: "/pics/pic2.jpg",
  },
  {
    slug: "job-3",
    tag: "Recent Work",
    caption: "Tuscaloosa property — professional surface cleaning",
    src: "/pics/pic3.jpg",
  },
  {
    slug: "job-4",
    tag: "Recent Work",
    caption: "Tuscaloosa property — professional surface cleaning",
    src: "/pics/pic4.jpg",
  },
  {
    slug: "job-5",
    tag: "Recent Work",
    caption: "Tuscaloosa property — professional surface cleaning",
    src: "/pics/pic5.jpg",
  },
  {
    slug: "job-6",
    tag: "Recent Work",
    caption: "House washing — window and siding cleaning",
    src: "/pics/pic6.jpg",
  },
];

export function Gallery() {
  return (
    <Section
      id="work"
      eyebrow="Previous Jobs"
      title="Recent work"
      description="Real properties, real results. A sample of our recent jobs in Tuscaloosa."
    >
      <Stagger
        stagger={0.06}
        amount={0.15}
        margin="-80px"
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {JOBS.map((job) => (
          <StaggerItem key={job.slug}>
            <figure className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card/85 dark:bg-card/50 backdrop-blur-xl">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={job.src}
                  alt={job.caption}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />

                {/* Bottom fade for caption legibility */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/70 via-background/0 to-background/0" />

                {/* Service tag */}
                <span className="absolute left-3 top-3 inline-flex items-center rounded-full border border-white/20 bg-background/60 px-3 py-1 text-xs font-medium text-foreground backdrop-blur-md">
                  {job.tag}
                </span>
              </div>

            </figure>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
