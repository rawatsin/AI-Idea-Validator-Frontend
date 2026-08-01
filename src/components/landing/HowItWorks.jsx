import {
  FileText,
  BrainCircuit,
  BarChart3,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Submit Your Idea",
    description:
      "Describe your startup idea, target audience, and business model using our simple idea submission form.",
    icon: FileText,
  },
  {
    number: "02",
    title: "AI Analyzes Everything",
    description:
      "Our AI evaluates your idea for strengths, weaknesses, market opportunities, competition, and potential risks.",
    icon: BrainCircuit,
  },
  {
    number: "03",
    title: "Receive Actionable Insights",
    description:
      "Get a structured validation report with recommendations to refine and improve your business idea.",
    icon: BarChart3,
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-white dark:bg-gray-900 py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950 px-4 py-2 text-sm font-medium text-blue-700 dark:text-blue-300">
            HOW IT WORKS
          </span>

          <h2 className="mt-6 text-4xl font-semibold tracking-tight text-gray-900 dark:text-gray-100 md:text-5xl">
            Validate Your Idea in
            <span className="text-blue-600 dark:text-blue-400"> Three Simple Steps</span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-400">
            From idea submission to AI-powered insights, the process takes
            only a few moments.
          </p>
        </div>

        {/* Steps Timeline */}
        <div className="relative mx-auto mt-20 max-w-4xl">
          {/* Subtle vertical connector line */}
          <div className="absolute left-8 top-8 bottom-8 w-px bg-gray-200 dark:bg-gray-700 hidden md:block" />

          <div className="space-y-8">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="group relative flex flex-col gap-6 md:flex-row md:items-start"
                >
                  {/* Step Indicator */}
                  <div className="relative z-10 flex shrink-0 items-center justify-center">
                    {/* The outer circle matches the section background to "cut" the vertical line */}
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white dark:bg-gray-900 border-4 border-white dark:border-gray-900 shadow-sm">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 dark:bg-blue-500 text-white font-semibold text-sm shadow-md shadow-blue-600/20">
                        {step.number}
                      </div>
                    </div>
                  </div>

                  {/* Content Card */}
                  <div className="flex-1 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-800 p-6 shadow-sm transition-all hover:shadow-md hover:border-gray-300 dark:hover:border-gray-700 md:p-8">
                    <div className="mb-4 flex items-center gap-3">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gray-50 dark:bg-gray-700 transition-colors group-hover:bg-blue-50 dark:group-hover:bg-blue-900">
                        <Icon className="h-5 w-5 text-gray-500 dark:text-gray-400 transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400" />
                      </div>

                      <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                        {step.title}
                      </h3>
                    </div>

                    <p className="text-[15px] leading-7 text-gray-600 dark:text-gray-400">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}