"use client";

import * as React from "react";
import { Phone } from "lucide-react";

import { Section } from "@/components/shared";
import { Reveal } from "@/components/motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQS = [
  {
    q: "How much does pressure washing cost?",
    a: "Pricing depends on the size of the area and the type of service. Our jobs start from $89 for a driveway and walkway cleaning, and $179 for a full-house soft wash. Every property is different, so we always provide a free, no-obligation quote before any work begins. Contact us and we'll give you an accurate price within 24 hours.",
  },
  {
    q: "Do I need to be home during the service?",
    a: "No — you don't need to be home as long as we have access to the areas being cleaned and a water source (outdoor spigot). Many of our customers are at work while we complete the job. We'll send you before and after photos so you can see the results, and we'll let you know when we're done.",
  },
  {
    q: "How long does the job take?",
    a: "Most residential jobs take between 1 and 3 hours depending on the size of the property and the services requested. A driveway-only cleaning can take as little as 45 minutes, while a full-house soft wash with patios and decks may take 2–3 hours. We'll give you a time estimate when you book.",
  },
  {
    q: "Is pressure washing safe for my plants and landscaping?",
    a: "Yes — we take your landscaping seriously. Before we start, we pre-wet all surrounding plants, grass, and garden beds. We use eco-safe, biodegradable detergents that are plant- and pet-friendly. After cleaning, we rinse down all vegetation again to make sure no residue is left behind. Your yard will be just as healthy as when we arrived.",
  },
  {
    q: "How often should I pressure wash my home or driveway?",
    a: "For most homes in Tuscaloosa, we recommend pressure washing once a year — typically in the spring or early summer. Driveways and sidewalks can benefit from annual cleaning due to oil stains, dirt, and weathering. If your home has heavy tree coverage or tends to develop algae and mildew, twice a year may be ideal. Our Platinum membership plan includes quarterly visits to keep your property looking its best year-round.",
  },
  {
    q: "What areas do you serve?",
    a: "We are based in Tuscaloosa, Alabama, and serve Tuscaloosa and the surrounding areas. If you're unsure whether we cover your location, give us a call at (205) 908-7466 and we'll let you know right away.",
  },
  {
    q: "What is the difference between pressure washing and soft washing?",
    a: "Pressure washing uses high-pressure water (1,700–3,000 PSI) to blast away dirt, oil, and grime from hard surfaces like concrete, brick, and pavers. Soft washing uses low pressure (under 500 PSI) combined with eco-safe cleaning solutions to gently clean delicate surfaces like siding, roofs, painted wood, and stucco. Soft washing kills algae and mildew at the root, so results last much longer. We assess every surface before we start and always choose the right method for the material.",
  },
  {
    q: "How do I book an appointment or get a free quote?",
    a: "It's easy — just click the 'Get a Free Quote' button anywhere on this page and fill out the short form. You can also call or text us directly at (205) 908-7466. We typically respond within 24 hours to confirm details, provide pricing, and schedule your visit at a time that works for you.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept cash, check, Venmo, Zelle, and all major credit and debit cards. Payment is due upon completion of the job. We never ask for full payment upfront.",
  },
];

export function Faq() {
  return (
    <Section
      id="faq"
      eyebrow="FAQ"
      title="Frequently asked questions"
      description="Everything you need to know before booking. Don't see your question? Give us a call."
    >
      <Reveal preset="slide-up" amount={0.2}>
        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="space-y-3">
            {FAQS.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="rounded-xl border border-border/60 bg-card/85 px-6 backdrop-blur-xl transition-colors hover:border-primary/40 dark:bg-card/50"
              >
                <AccordionTrigger className="py-5 text-left text-base font-medium tracking-tight hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {/* Bottom CTA */}
          <div className="mt-10 flex flex-col items-center gap-2 rounded-2xl border border-border/60 bg-card/85 py-7 text-center backdrop-blur-xl dark:bg-card/50">
            <p className="text-sm text-muted-foreground">Still have questions?</p>
            <a
              href="tel:12059087466"
              className="inline-flex items-center gap-2 text-lg font-semibold text-primary transition-colors hover:text-primary/80"
            >
              <Phone className="h-5 w-5" />
              Call us at (205) 908-7466
            </a>
            <p className="text-xs text-muted-foreground">We're happy to help — call or text anytime.</p>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
