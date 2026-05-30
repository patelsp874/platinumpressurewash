"use client";

import * as React from "react";
import Image from "next/image";
import { Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { CtaButton, LinkButton } from "@/components/shared";
import { dispatchOpenQuote } from "@/components/sections/quote-dialog";
import { Phone } from "lucide-react";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      {/* Slow drifting gradient backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="animate-drift-1 h-[640px] w-[640px] rounded-full bg-royal-500/25 blur-3xl" />
        </div>
        <div className="absolute right-0 top-0">
          <div className="animate-drift-2 h-[440px] w-[440px] rounded-full bg-aqua-300/20 blur-3xl" />
        </div>
        <div className="absolute -bottom-32 -left-32">
          <div className="animate-drift-3 h-[520px] w-[520px] rounded-full bg-royal-400/20 blur-3xl" />
        </div>
        {/* Subtle vignette top + bottom for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-transparent to-background/40" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8 lg:py-28">
        <Stagger
          immediate
          stagger={0.12}
          className="flex flex-col justify-center"
        >
          <StaggerItem>
            <Badge
              variant="secondary"
              className="mb-6 w-fit gap-1.5 border border-royal-500/30 bg-royal-500/10 text-primary hover:bg-royal-500/15"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Premium exterior surface care
            </Badge>
          </StaggerItem>

          <StaggerItem>
            <h1 className="text-balance text-4xl font-semibold leading-[1.05] tracking-tighter sm:text-5xl lg:text-6xl xl:text-7xl">
              Restore the shine.{" "}
              <span className="bg-gradient-to-r from-royal-600 via-aqua-500 to-royal-400 bg-clip-text text-transparent">
                Protect the surface.
              </span>
            </h1>
          </StaggerItem>

          <StaggerItem>
            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Professional pressure washing for driveways, decks, siding, and
              commercial properties. Eco-conscious detergents, fully insured
              crew, results that last.
            </p>
            <p className="mt-2 text-sm font-medium text-primary">
              📍 Serving Tuscaloosa &amp; surrounding areas
            </p>
          </StaggerItem>

          <StaggerItem>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <CtaButton onClick={() => dispatchOpenQuote()} size="lg">
                Get a Free Quote
              </CtaButton>
              <LinkButton href="#services" variant="outline" size="lg">
                See Services
              </LinkButton>
            </div>
            <a
              href="tel:12059087466"
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              <Phone className="h-4 w-4 text-primary" />
              (205) 908-7466 — Call or text anytime
            </a>
          </StaggerItem>
        </Stagger>

        <Reveal
          preset="scale"
          immediate
          delay={0.2}
          className="relative mx-auto w-full max-w-[360px] sm:max-w-[420px] lg:max-w-[480px]"
        >
          {/* Outer ambient glows */}
          <div className="pointer-events-none absolute -inset-10 -z-10 rounded-[3rem] bg-royal-500/30 blur-3xl" />
          <div className="pointer-events-none absolute -inset-8 -z-10 rounded-[3rem] bg-silver-400/10 blur-2xl" />

          {/* Framed logo emblem */}
          <div className="relative isolate aspect-square w-full overflow-hidden rounded-[2rem] border border-royal-400/30 shadow-[0_30px_80px_-20px_rgba(42,79,214,0.5)]">
            {/* Rich blue backdrop (multiply target) */}
            <div className="absolute inset-0 bg-gradient-to-br from-royal-400 via-royal-500 to-royal-700" />

            {/* Soft radial highlight, top-left, simulates light source */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.32),transparent_55%)]" />

            {/* Logo — multiply blend turns the PNG's white background into the gradient */}
            <Image
              src="/logo.png"
              alt="Platinum Pressure Wash"
              fill
              sizes="(max-width: 640px) 80vw, (max-width: 1024px) 420px, 480px"
              priority
              className="relative object-contain p-6 mix-blend-multiply"
              style={{ filter: "brightness(1.15) contrast(1.05) saturate(1.1)" }}
            />

            {/* Top-to-bottom sheen for depth */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/15 via-transparent to-royal-900/30" />

            {/* Inset highlight ring for crisp glass edge */}
            <div className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/15" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
