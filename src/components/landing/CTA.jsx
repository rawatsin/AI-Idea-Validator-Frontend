import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
export default function CTA() {
  return (
    <section className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-[2rem] bg-primary px-6 py-16 text-primary-foreground sm:px-12 sm:py-20">
          <div className="absolute right-0 top-0 size-80 rounded-full bg-accent/25 blur-3xl" />
          <div className="relative max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-foreground/70">
              Start with what you have
            </p>
            <h2 className="mt-5 text-balance text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">
              The best time to test an idea is before you build it.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-primary-foreground/75">
              Get your first validation report free. No credit card. No
              ceremony.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/register"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-primary-foreground px-5 py-3.5 font-semibold text-primary transition-transform hover:-translate-y-0.5"
              >
                Get started free{" "}
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center justify-center rounded-xl border border-primary-foreground/25 px-5 py-3.5 font-semibold text-primary-foreground hover:bg-primary-foreground/10"
              >
                Sign in
              </Link>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-xs text-primary-foreground/70">
              <span className="flex items-center gap-2">
                <Check className="size-4 text-accent" /> Free forever plan
              </span>
              <span className="flex items-center gap-2">
                <Check className="size-4 text-accent" /> Private workspace
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
