import {
  BrainCircuit,
  BarChart3,
  ShieldAlert,
  Lightbulb,
  Lock,
  Rocket,
} from "lucide-react";
const features = [
  {
    icon: BrainCircuit,
    title: "AI-powered validation",
    description:
      "Structured feedback that turns a fuzzy concept into a clear decision.",
  },
  {
    icon: BarChart3,
    title: "Market perspective",
    description:
      "Understand your audience, demand, and where an opportunity may be hiding.",
  },
  {
    icon: ShieldAlert,
    title: "Risk detection",
    description:
      "Surface weak assumptions and obstacles before they become expensive.",
  },
  {
    icon: Rocket,
    title: "Growth angles",
    description:
      "Find sharper positioning and practical ways to move the idea forward.",
  },
  {
    icon: Lightbulb,
    title: "Useful suggestions",
    description:
      "Get recommendations written for action, not for a slide deck.",
  },
  {
    icon: Lock,
    title: "Private idea vault",
    description: "Keep your thinking in one quiet, secure place as it evolves.",
  },
];
export default function Features() {
  return (
    <section
      id="features"
      className="border-b border-border bg-muted/40 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
              A better starting point
            </p>
            <h2 className="mt-4 text-balance text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
              Clarity for the messy middle.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-muted-foreground">
            The questions are simple. The insight is not. We help you ask better
            ones.
          </p>
        </div>
        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, description }, index) => (
            <article
              key={title}
              className={`group bg-card p-7 transition-colors hover:bg-primary hover:text-primary-foreground sm:p-9 ${index === 0 ? "lg:col-span-2" : ""}`}
            >
              <div className="flex items-start justify-between">
                <span className="flex size-11 items-center justify-center rounded-xl bg-muted text-primary transition-colors group-hover:bg-primary-foreground/15 group-hover:text-primary-foreground">
                  <Icon className="size-5" />
                </span>
                <span className="font-mono text-xs text-muted-foreground group-hover:text-primary-foreground/60">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-12 text-xl font-semibold">{title}</h3>
              <p className="mt-3 max-w-sm text-sm leading-7 text-muted-foreground group-hover:text-primary-foreground/75">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
