"use client";

import * as React from "react";
import { ArrowRight, CheckCircle2, Send } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mbdblnqk";

const PLANS = [
  { value: "essential", label: "Essential" },
  { value: "premium", label: "Premium" },
  { value: "platinum", label: "Platinum" },
  { value: "just-a-quote", label: "Just a quote" },
] as const;

type PlanValue = (typeof PLANS)[number]["value"];
const PLAN_VALUES = new Set<string>(PLANS.map((p) => p.value));

type Status = "idle" | "submitting" | "success" | "error";

/** Global event other components dispatch to open the quote dialog. */
export const OPEN_QUOTE_EVENT = "open-quote-dialog";

export function dispatchOpenQuote(plan?: PlanValue) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(OPEN_QUOTE_EVENT, { detail: { plan } }),
  );
}

export function QuoteDialog() {
  const [open, setOpen] = React.useState(false);
  const [plan, setPlan] = React.useState<PlanValue>("just-a-quote");
  const [status, setStatus] = React.useState<Status>("idle");
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    function handler(e: Event) {
      const detail = (e as CustomEvent).detail as
        | { plan?: string }
        | undefined;
      if (detail?.plan && PLAN_VALUES.has(detail.plan)) {
        setPlan(detail.plan as PlanValue);
      } else {
        setPlan("just-a-quote");
      }
      setStatus("idle");
      setError(null);
      setOpen(true);
    }

    window.addEventListener(OPEN_QUOTE_EVENT, handler);
    return () => window.removeEventListener(OPEN_QUOTE_EVENT, handler);
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setStatus("submitting");

    try {
      const formData = new FormData(e.currentTarget);
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setStatus("success");
        return;
      }

      const data = (await res.json().catch(() => null)) as
        | { errors?: { message?: string }[] }
        | null;
      const message =
        data?.errors?.[0]?.message ??
        "Something went wrong sending your request. Please try again.";
      setError(message);
      setStatus("error");
    } catch {
      setError("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        className="max-w-2xl border-border/60 bg-card/95 backdrop-blur-xl p-0 sm:p-0 overflow-hidden"
        showCloseButton
      >
        {/* Decorative blue glow */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-royal-500/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-silver-400/10 blur-3xl" />

        {status === "success" ? (
          <div className="relative p-8 text-center sm:p-10">
            <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary/20 text-primary ring-4 ring-primary/10">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <DialogTitle className="mt-6 text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
              Thanks! We&rsquo;ve received your request.
            </DialogTitle>
            <DialogDescription className="mx-auto mt-3 max-w-md text-pretty">
              We&rsquo;ll contact you shortly &mdash; typically within 24 hours
              &mdash; to confirm details and schedule your visit.
            </DialogDescription>
          </div>
        ) : (
          <>
            <DialogHeader className="relative px-6 pt-6 sm:px-8 sm:pt-8">
              <DialogTitle className="text-balance text-xl font-semibold tracking-tight sm:text-2xl">
                Request a free quote
              </DialogTitle>
              <DialogDescription className="text-pretty">
                Tell us a bit about your property and we&rsquo;ll get back with
                pricing and scheduling &mdash; usually within 24 hours.
              </DialogDescription>
            </DialogHeader>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="relative px-6 pb-6 pt-4 sm:px-8 sm:pb-8 sm:pt-5"
            >
              <input
                type="hidden"
                name="_subject"
                value="New quote request — Platinum Pressure Wash"
              />

              <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                <Field label="Name" htmlFor="qd-name">
                  <Input
                    id="qd-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder=""
                    className="h-11 border-white/15 bg-background/60 backdrop-blur-md"
                  />
                </Field>

                <Field label="Phone" htmlFor="qd-phone">
                  <Input
                    id="qd-phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder=""
                    className="h-11 border-white/15 bg-background/60 backdrop-blur-md"
                  />
                </Field>

                <Field label="Email" htmlFor="qd-email">
                  <Input
                    id="qd-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder=""
                    className="h-11 border-white/15 bg-background/60 backdrop-blur-md"
                  />
                </Field>

                <Field label="Address" htmlFor="qd-address">
                  <Input
                    id="qd-address"
                    name="address"
                    type="text"
                    required
                    autoComplete="street-address"
                    placeholder=""
                    className="h-11 border-white/15 bg-background/60 backdrop-blur-md"
                  />
                </Field>

                <Field
                  label="Which plan?"
                  htmlFor="qd-plan"
                  className="sm:col-span-2"
                >
                  <select
                    id="qd-plan"
                    name="plan"
                    value={plan}
                    onChange={(e) => setPlan(e.target.value as PlanValue)}
                    required
                    className={cn(
                      "flex h-11 w-full appearance-none rounded-md border border-white/15 bg-background/60 px-3 text-base text-foreground shadow-xs backdrop-blur-md transition-colors",
                      "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                      "bg-[length:18px_18px] bg-[right_0.75rem_center] bg-no-repeat pr-10",
                      "bg-[url('data:image/svg+xml;charset=UTF-8,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 fill=%27none%27 viewBox=%270 0 24 24%27 stroke-width=%272%27 stroke=%27currentColor%27%3e%3cpath stroke-linecap=%27round%27 stroke-linejoin=%27round%27 d=%27m6 9 6 6 6-6%27 /%3e%3c/svg%3e')]",
                    )}
                  >
                    {PLANS.map((p) => (
                      <option
                        key={p.value}
                        value={p.value}
                        className="bg-background text-foreground"
                      >
                        {p.label}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field
                  label="Message"
                  htmlFor="qd-message"
                  optional
                  className="sm:col-span-2"
                >
                  <textarea
                    id="qd-message"
                    name="message"
                    rows={3}
                    placeholder=""
                    className={cn(
                      "flex w-full resize-none rounded-md border border-white/15 bg-background/60 px-3 py-2 text-base shadow-xs backdrop-blur-md transition-colors",
                      "placeholder:text-muted-foreground/70",
                      "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                    )}
                  />
                </Field>
              </div>

              {error && (
                <p
                  role="alert"
                  className="mt-4 rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive"
                >
                  {error}
                </p>
              )}

              <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-muted-foreground">
                  We typically respond within 24 hours.
                </p>
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className={cn(
                    "group/cta relative inline-flex h-12 shrink-0 items-center justify-center gap-2 overflow-hidden rounded-lg px-8 font-medium text-white shadow-lg shadow-royal-700/20",
                    "bg-gradient-to-r from-royal-700 via-royal-600 to-royal-500",
                    "ring-1 ring-inset ring-white/15",
                    "transition-[transform,box-shadow,filter] duration-300",
                    "hover:shadow-royal-700/40 hover:brightness-110 active:translate-y-px",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                    "disabled:cursor-not-allowed disabled:opacity-70",
                  )}
                >
                  <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover/cta:translate-x-full" />
                  {status === "submitting" ? (
                    <span className="relative z-10">Sending...</span>
                  ) : (
                    <>
                      <Send className="relative z-10 h-4 w-4" />
                      <span className="relative z-10">Send Request</span>
                      <ArrowRight className="relative z-10 h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

type FieldProps = {
  label: string;
  htmlFor: string;
  optional?: boolean;
  className?: string;
  children: React.ReactNode;
};

function Field({
  label,
  htmlFor,
  optional = false,
  className,
  children,
}: FieldProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <label
        htmlFor={htmlFor}
        className="flex items-baseline gap-2 text-sm font-medium"
      >
        <span>{label}</span>
        {optional && (
          <span className="text-xs font-normal text-muted-foreground">
            (optional)
          </span>
        )}
      </label>
      {children}
    </div>
  );
}
