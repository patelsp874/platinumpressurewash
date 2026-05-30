"use client";

import * as React from "react";
import { ArrowRight, CheckCircle2, Mail } from "lucide-react";

import { Section } from "@/components/shared";
import { Reveal } from "@/components/motion";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FORMSPREE_ENDPOINT = "https://formspree.io/f/mbdblnqk";

type Status = "idle" | "submitting" | "success" | "error";

export function Newsletter() {
  const [email, setEmail] = React.useState("");
  const [status, setStatus] = React.useState<Status>("idle");
  const [error, setError] = React.useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (!EMAIL_RE.test(email.trim())) {
      setStatus("error");
      setError("Please enter a valid email address.");
      return;
    }

    setStatus("submitting");

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email: email.trim(), _subject: "New newsletter signup — Platinum Pressure Wash" }),
      });

      if (res.ok) {
        setStatus("success");
      } else {
        const data = (await res.json().catch(() => null)) as { errors?: { message?: string }[] } | null;
        const message = data?.errors?.[0]?.message ?? "Something went wrong. Please try again.";
        setError(message);
        setStatus("error");
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  }

  return (
    <Section id="signup" size="sm">
      <Reveal preset="slide-up" amount={0.3}>
        <div className="mx-auto max-w-2xl">
          <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-card/85 dark:bg-card/50 p-8 backdrop-blur-xl sm:p-10">
            <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-royal-500/25 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-silver-400/15 blur-3xl" />

            <div className="relative">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <Mail className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
                Seasonal discounts, straight to your inbox.
              </h2>
              <p className="mt-3 text-pretty text-muted-foreground">
                Limited promotions, maintenance reminders, and tips for keeping
                your surfaces sharp between visits. No spam — unsubscribe any
                time.
              </p>

              {status === "success" ? (
                <div className="mt-6 flex items-start gap-3 rounded-xl border border-primary/30 bg-primary/10 p-4 text-sm">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <p className="font-medium text-foreground">
                      You&rsquo;re on the list.
                    </p>
                    <p className="mt-1 text-muted-foreground">
                      We&rsquo;ll send your first seasonal promotion as soon as
                      it goes live.
                    </p>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-6 flex flex-col gap-3 sm:flex-row"
                >
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <Input
                    id="newsletter-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === "error") {
                        setStatus("idle");
                        setError(null);
                      }
                    }}
                    aria-invalid={status === "error"}
                    aria-describedby={error ? "newsletter-error" : undefined}
                    className="h-12 flex-1 border-white/15 bg-background/60 text-base backdrop-blur-md placeholder:text-muted-foreground/70"
                  />

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className={cn(
                      "group/cta relative inline-flex h-12 shrink-0 items-center justify-center gap-2 overflow-hidden rounded-lg px-6 font-medium text-white shadow-lg shadow-royal-700/20",
                      "bg-gradient-to-r from-royal-700 via-royal-600 to-royal-500",
                      "ring-1 ring-inset ring-white/15",
                      "transition-[transform,box-shadow,filter] duration-300",
                      "hover:shadow-royal-700/40 hover:brightness-110 active:translate-y-px",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                      "disabled:cursor-not-allowed disabled:opacity-70",
                    )}
                  >
                    <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover/cta:translate-x-full" />
                    <span className="relative z-10">
                      {status === "submitting" ? "Sending..." : "Get Promotions"}
                    </span>
                    {status !== "submitting" && (
                      <ArrowRight className="relative z-10 h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
                    )}
                  </button>
                </form>
              )}

              {error && (
                <p
                  id="newsletter-error"
                  role="alert"
                  className="mt-3 text-sm text-destructive"
                >
                  {error}
                </p>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
