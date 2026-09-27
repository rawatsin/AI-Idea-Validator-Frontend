'use client'
import Link from "next/link";
import {
  ArrowUpRight,
  BrainCircuit,
  Check,
  Circle,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

export default function HeroSection() {
  const {user}=useAuth();
  return (
    <section className="relative overflow-hidden border-b border-border bg-background pt-36 pb-20 sm:pt-44 sm:pb-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_10%,color-mix(in_srgb,var(--primary)_12%,transparent),transparent_35%)]" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_.95fr] lg:gap-20">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              <Circle className="size-2 fill-current" /> Built for the first 10%
            </div>
            <h1 className="max-w-3xl text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.055em] sm:text-7xl">
              Think clearly.
              <br />
              <span className="text-primary">Build confidently.</span>
            </h1>
            <p className="mt-7 max-w-xl text-pretty text-lg leading-8 text-muted-foreground">
              Turn the spark of an idea into an evidence-backed next step. Idea
              Validator brings focus to the questions that matter before you
              invest your time.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href={user ? "/dashboard" : "/register"}
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 font-semibold text-primary-foreground shadow-xl shadow-primary/20 transition-transform hover:-translate-y-0.5"
              >
                Validate an idea{" "}
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="#how-it-works"
                className="inline-flex items-center justify-center rounded-xl border border-border bg-card px-5 py-3.5 font-semibold transition-colors hover:bg-muted"
              >
                See how it works
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-muted-foreground">
              <span className="flex items-center gap-2">
                <Check className="size-4 text-accent" /> Private by default
              </span>
              <span className="flex items-center gap-2">
                <Check className="size-4 text-accent" /> Takes under 2 minutes
              </span>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-5 rounded-[2rem] bg-primary/10 blur-3xl" />
            <div className="relative rotate-1 rounded-[1.75rem] border border-border bg-card p-4 shadow-2xl shadow-foreground/10 transition-transform hover:rotate-0 sm:p-6">
              <div className="flex items-center justify-between border-b border-border pb-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    Validation report
                  </p>
                  <h2 className="mt-2 text-xl font-semibold">
                    AI Resume Builder
                  </h2>
                </div>
                <span className="rounded-full bg-accent/20 px-3 py-1.5 text-sm font-bold text-accent-foreground">
                  8.8 / 10
                </span>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-primary/10 p-5 sm:col-span-2">
                  <BrainCircuit className="size-6 text-primary" />
                  <p className="mt-5 text-sm font-semibold">
                    Strong product-market fit
                  </p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Clear value proposition for students and fresh graduates.
                  </p>
                </div>
                <div className="rounded-2xl bg-muted p-5">
                  <TrendingUp className="size-6 text-primary" />
                  <p className="mt-4 text-sm font-semibold">Opportunity</p>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    Growing demand for AI career tools.
                  </p>
                </div>
                <div className="rounded-2xl bg-accent/15 p-5">
                  <ShieldCheck className="size-6 text-accent-foreground" />
                  <p className="mt-4 text-sm font-semibold">Watch closely</p>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    Crowded market. Niche down to win.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-24 grid max-w-3xl grid-cols-2 gap-8 border-t border-border pt-8 sm:grid-cols-4">
          <div>
            <p className="text-2xl font-semibold">
              500<span className="text-primary">+</span>
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Ideas validated
            </p>
          </div>
          <div>
            <p className="text-2xl font-semibold">
              95<span className="text-primary">%</span>
            </p>
            <p className="mt-1 text-xs text-muted-foreground">Signal clarity</p>
          </div>
          <div>
            <p className="text-2xl font-semibold">
              10<span className="text-primary">s</span>
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              To first insight
            </p>
          </div>
          <div>
            <p className="text-2xl font-semibold">
              24<span className="text-primary">/7</span>
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Always available
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
