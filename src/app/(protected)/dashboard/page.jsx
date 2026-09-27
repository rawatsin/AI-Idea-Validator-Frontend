"use client";

import Link from "next/link";
import {
  ArrowRight,
  Lightbulb,
  Sparkles,
  Rocket,
  Plus,
  Compass,
  Crown,
  CalendarDays,
  ArrowUpRight,
} from "lucide-react";

import { useAuth } from "@/hooks/useAuth";

export default function DashboardPage() {
  const { user, subscriptionInfo } = useAuth();

  const plan = subscriptionInfo?.plan?.toLowerCase();
  const expiryDate = subscriptionInfo?.expiryDate;
  const hasPlan = !!plan;

  const formattedExpiry = expiryDate
    ? new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }).format(new Date(expiryDate))
    : null;

  const planLabel = plan ? plan.charAt(0).toUpperCase() + plan.slice(1) : null;

  const canUpgrade = plan === "free" || plan === "pro";

  if (!hasPlan) {
    return (
      <main className="min-h-screen bg-background">
        <div className="mx-auto max-w-4xl px-6 py-10 sm:py-14">
          <section className="relative overflow-hidden rounded-[2rem] border border-border bg-card p-8 text-center shadow-sm sm:p-14">
            <div className="absolute -right-20 -top-20 size-72 rounded-full bg-primary/10 blur-3xl" />

            <div className="relative mx-auto max-w-xl">
              <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-primary/10">
                <Crown className="size-8 text-primary" />
              </div>

              <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-primary">
                One step to get started
              </p>

              <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Choose your plan first
              </h1>

              <p className="mt-4 leading-7 text-muted-foreground">
                Pick a plan that fits how you want to validate your ideas. Once
                you choose one, your workspace will be ready to go.
              </p>

              <Link
                href="/choosePlan"
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                Choose a plan
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </section>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-6 py-10 sm:py-14">
        <section className="relative overflow-hidden rounded-[2rem] bg-primary p-7 text-primary-foreground shadow-2xl shadow-primary/15 sm:p-10">
          <div className="absolute -right-20 -top-24 size-72 rounded-full bg-accent/25 blur-3xl" />

          <div className="relative">
            <p className="text-sm text-primary-foreground/70">
              Your idea studio
            </p>

            <h1 className="mt-3 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
              Welcome back, {user?.username || "builder"}.
            </h1>

            <p className="mt-4 max-w-xl leading-7 text-primary-foreground/75">
              Move the idea forward with a little more signal and a lot less
              guesswork.
            </p>

            <Link
              href="/dashboard/ideas/new"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-primary-foreground px-5 py-3.5 font-semibold text-primary transition-transform hover:-translate-y-0.5"
            >
              <Plus className="size-4" />
              Validate new idea
            </Link>
          </div>
        </section>

        <section className="mt-8 rounded-3xl border border-border bg-card p-6 sm:p-7">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                <Crown className="size-6 text-primary" />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
                  Current plan
                </p>

                <div className="mt-1 flex items-center gap-3">
                  <h2 className="text-2xl font-semibold">{planLabel}</h2>

                  <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold capitalize text-primary">
                    Active
                  </span>
                </div>

                {formattedExpiry && (
                  <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                    <CalendarDays className="size-4" />
                    Expires {formattedExpiry}
                  </div>
                )}
              </div>
            </div>

            {canUpgrade && (
              <Link
                href="/choosePlan"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-border bg-background px-5 py-3 font-semibold transition-colors hover:bg-muted"
              >
                Upgrade plan
                <ArrowUpRight className="size-4" />
              </Link>
            )}
          </div>
        </section>

        <section className="mt-12">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                Your workspace
              </p>

              <h2 className="mt-3 text-2xl font-semibold tracking-tight">
                Quick actions
              </h2>
            </div>
          </div>

          <div className="mt-6 grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-3">
            <Link
              href="/dashboard/ideas/new"
              className="group bg-card p-7 transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <Lightbulb className="size-7 text-accent group-hover:text-accent" />

              <h3 className="mt-10 text-lg font-semibold">Submit an idea</h3>

              <p className="mt-2 text-sm leading-6 text-muted-foreground group-hover:text-primary-foreground/70">
                Describe the opportunity and get a focused AI read.
              </p>

              <ArrowRight className="mt-7 size-5 text-primary group-hover:text-primary-foreground" />
            </Link>

            <div className="bg-card p-7">
              <Sparkles className="size-7 text-primary" />

              <h3 className="mt-10 text-lg font-semibold">AI analysis</h3>

              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Your validation reports will appear here.
              </p>
            </div>

            <div className="bg-card p-7">
              <Rocket className="size-7 text-accent" />

              <h3 className="mt-10 text-lg font-semibold">Published ideas</h3>

              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Nothing published yet. Keep exploring.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-12 rounded-3xl border border-border bg-card p-7 sm:p-9">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                Idea vault
              </p>

              <h2 className="mt-3 text-2xl font-semibold">Your ideas</h2>

              <p className="mt-2 text-sm text-muted-foreground">
                A private home for every possibility worth exploring.
              </p>
            </div>

            <Compass className="size-6 text-muted-foreground" />
          </div>

          <div className="mt-8 rounded-2xl border border-dashed border-border bg-muted/40 px-6 py-16 text-center">
            <Lightbulb className="mx-auto size-10 text-muted-foreground/50" />

            <h3 className="mt-5 text-lg font-semibold">No ideas yet</h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
              Start with a rough thought. The report will help you decide what
              deserves your next experiment.
            </p>

            <Link
              href="/dashboard/ideas/new"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground"
            >
              Submit your first idea
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
