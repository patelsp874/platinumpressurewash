"use client";

import * as React from "react";
import { ArrowRight, Phone } from "lucide-react";

import { Reveal } from "@/components/motion";
import { dispatchOpenQuote } from "@/components/sections/quote-dialog";

export function CtaBanner() {
  return (
    <section className="relative isolate overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-royal-600 via-royal-500 to-aqua-500" />
      {/* Decorative glows */}
      <div className="pointer-events-none absolute -top-32 -right-32 h-[480px] w-[480px] rounded-full bg-white/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-[480px] w-[480px] rounded-full bg-aqua-300/20 blur-3xl" />

      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <Reveal preset="slide-up" amount={0.3}>
          <div className="flex flex-col items-center gap-6 text-center">
            <h2 className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Ready for a cleaner property?
            </h2>
            <p className="max-w-xl text-pretty text-base text-white/80 sm:text-lg">
              Get a free, no-obligation quote today. We serve Tuscaloosa and
              surrounding areas — fast response, fair pricing, guaranteed results.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => dispatchOpenQuote()}
                className="group relative inline-flex h-12 items-center gap-2 overflow-hidden rounded-lg bg-white px-8 font-semibold text-royal-600 shadow-lg transition-all duration-300 hover:brightness-105 active:translate-y-px"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              <a
                href="tel:12059087466"
                className="inline-flex h-12 items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-8 font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                <Phone className="h-4 w-4" />
                (205) 908-7466
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
