import { FileText, BrainCircuit, BarChart3, ArrowDown } from "lucide-react";
const steps = [
  {
    number: "01",
    title: "Bring the rough idea",
    description:
      "Describe the problem, the people you want to help, and what you think could change.",
    icon: FileText,
  },
  {
    number: "02",
    title: "Let the signal emerge",
    description:
      "AI reads across market fit, competition, risks, and the assumptions underneath your pitch.",
    icon: BrainCircuit,
  },
  {
    number: "03",
    title: "Choose your next move",
    description:
      "Use a focused report to refine, test, pause, or confidently build what comes next.",
    icon: BarChart3,
  },
];
export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="border-b border-border bg-background py-24 sm:py-32"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
            A simple loop
          </p>
          <h2 className="mt-4 text-balance text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
            From hunch to next step.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">
            No complicated frameworks. Just enough structure to make the next
            decision with more confidence.
          </p>
        </div>
        <div className="mt-16 flex flex-col gap-5">
          {steps.map(({ number, title, description, icon: Icon }, index) => (
            <div
              key={number}
              className="grid gap-5 rounded-3xl border border-border bg-card p-6 sm:grid-cols-[72px_1fr_80px] sm:items-center sm:p-8"
            >
              <span className="font-mono text-sm font-semibold text-accent">
                {number}
              </span>
              <div className="flex items-start gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </span>
                <div>
                  <h3 className="text-xl font-semibold">{title}</h3>
                  <p className="mt-2 max-w-xl text-sm leading-7 text-muted-foreground">
                    {description}
                  </p>
                </div>
              </div>
              {index < 2 ? (
                <ArrowDown className="hidden size-5 justify-self-end text-border sm:block" />
              ) : (
                <span className="hidden sm:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
