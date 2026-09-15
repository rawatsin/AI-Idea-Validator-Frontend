import { Check, Crown, Rocket, Sparkles } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    name: "Free",
    price: "0",
    description: "Test the waters with a single idea.",
    icon: Sparkles,
    features: [
      "1 idea per month",
      "Basic AI validation report",
      "Core market signals",
      "Community support",
    ],
    cta: "Start free",
    href: "/register",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "200",
    description: "For builders ready to ship with confidence.",
    icon: Rocket,
    features: [
      "5 ideas per month",
      "Detailed AI validation report",
      "Competitor & risk analysis",
      "Growth angles & positioning",
      "Private idea vault",
      "Email support",
    ],
    cta: "Go Pro",
    href: "/register",
    highlighted: true,
  },
  {
    name: "Premium",
    price: "500",
    description: "Deep insight for serious founders.",
    icon: Crown,
    features: [
      "Unlimited ideas",
      "Deep market research reports",
      "Priority AI processing",
      "Export to PDF",
      "Early access to new features",
      "Priority support",
    ],
    cta: "Go Premium",
    href: "/register",
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="relative overflow-hidden border-b border-border bg-background py-16 sm:py-24"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,color-mix(in_srgb,var(--primary)_10%,transparent),transparent_40%)]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
            Simple pricing
          </p>
          <h2 className="mt-4 text-balance text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
            Pick the plan that fits your pace.
          </h2>
          <p className="mt-4 text-pretty text-base leading-7 text-muted-foreground">
            Start free, upgrade when your ideas need deeper clarity.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3 lg:gap-6">
          {plans.map((plan) => {
            const Icon = plan.icon;
            const isHighlighted = plan.highlighted;

            return (
              <div
                key={plan.name}
                className={`relative flex flex-col rounded-3xl p-6 transition-transform hover:-translate-y-1 sm:p-7 ${
                  isHighlighted
                    ? "border border-primary bg-primary text-primary-foreground shadow-2xl shadow-primary/25 lg:scale-[1.03]"
                    : "border border-border bg-card shadow-lg shadow-foreground/5"
                }`}
              >
                {isHighlighted && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-background px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-primary shadow-md ring-1 ring-border">
                      <Sparkles className="size-3" />
                      Most popular
                    </span>
                  </div>
                )}

                <div className="flex items-center gap-3">
                  <span
                    className={`flex size-10 items-center justify-center rounded-xl ${
                      isHighlighted
                        ? "bg-primary-foreground/15 text-primary-foreground"
                        : "bg-muted text-primary"
                    }`}
                  >
                    <Icon className="size-5" />
                  </span>
                  <h3 className="text-lg font-semibold">{plan.name}</h3>
                </div>

                <div className="mt-5 flex items-baseline gap-1.5">
                  <span className="text-sm font-medium opacity-70">₹</span>
                  <span className="text-4xl font-semibold tracking-[-0.04em]">
                    {plan.price}
                  </span>
                  <span className="text-sm opacity-70">/month</span>
                </div>
                <p
                  className={`mt-2.5 text-sm leading-6 ${
                    isHighlighted ? "text-primary-foreground/80" : "text-muted-foreground"
                  }`}
                >
                  {plan.description}
                </p>

                <div
                  className={`my-5 h-px w-full ${
                    isHighlighted ? "bg-primary-foreground/15" : "bg-border"
                  }`}
                />

                <ul className="flex-1 space-y-2.5">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full ${
                          isHighlighted
                            ? "bg-primary-foreground/15 text-primary-foreground"
                            : "bg-accent/20 text-accent-foreground"
                        }`}
                      >
                        <Check className="size-3.5" strokeWidth={3} />
                      </span>
                      <span
                        className={`text-sm leading-6 ${
                          isHighlighted ? "text-primary-foreground/90" : "text-foreground"
                        }`}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={plan.href}
                  className={`mt-6 inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition-transform hover:-translate-y-0.5 ${
                    isHighlighted
                      ? "bg-background text-foreground shadow-lg"
                      : "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          All plans include private idea storage. Questions?{" "}
          <Link
            href="mailto:support@ideavalidator.in"
            className="font-semibold text-foreground underline-offset-4 hover:underline"
          >
            Get in touch
          </Link>
        </p>
      </div>
    </section>
  );
}