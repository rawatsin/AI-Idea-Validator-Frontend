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
    title: "AI-Powered Validation",
    description:
      "Receive structured feedback on your startup idea using advanced AI models trained to analyze business concepts.",
    // Added dark mode variants for the icon container
    iconBg: "bg-blue-100 dark:bg-blue-900",
    iconColor: "text-blue-600 dark:text-blue-400",
  },
  {
    icon: BarChart3,
    title: "Market Analysis",
    description:
      "Understand your potential audience, market demand, and growth opportunities before investing time or money.",
    iconBg: "bg-cyan-100 dark:bg-cyan-900",
    iconColor: "text-cyan-600 dark:text-cyan-400",
  },
  {
    icon: ShieldAlert,
    title: "Risk Detection",
    description:
      "Identify weaknesses, challenges, and hidden risks that could affect the success of your startup.",
    iconBg: "bg-orange-100 dark:bg-orange-900",
    iconColor: "text-orange-600 dark:text-orange-400",
  },
  {
    icon: Rocket,
    title: "Growth Opportunities",
    description:
      "Discover actionable opportunities to improve your product positioning and business strategy.",
    iconBg: "bg-green-100 dark:bg-green-900",
    iconColor: "text-green-600 dark:text-green-400",
  },
  {
    icon: Lightbulb,
    title: "Actionable Suggestions",
    description:
      "Get practical recommendations to refine your idea and make it more competitive in the market.",
    iconBg: "bg-yellow-100 dark:bg-yellow-900",
    iconColor: "text-yellow-600 dark:text-yellow-400",
  },
  {
    icon: Lock,
    title: "Private Idea Vault",
    description:
      "Your ideas stay secure and accessible from your personal dashboard whenever you need them.",
    iconBg: "bg-purple-100 dark:bg-purple-900",
    iconColor: "text-purple-600 dark:text-purple-400",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="bg-white py-28 dark:bg-gray-900" // Dark background for the section
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-300">
            FEATURES
          </span>

          <h2 className="mt-6 text-4xl font-semibold tracking-tight text-gray-900 md:text-5xl dark:text-gray-100">
            Everything You Need to
            <span className="text-blue-600 dark:text-blue-400">
              {" "}
              Validate Your Startup
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-400">
            Turn uncertain ideas into confident decisions with AI-powered
            insights, market intelligence, and practical recommendations.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:border-gray-300 hover:shadow-lg dark:border-gray-800 dark:bg-gray-800 dark:hover:border-gray-700"
              >
                {/* Icon */}
                <div
                  className={`mb-6 flex h-14 w-14 items-center justify-center rounded-xl ${feature.iconBg} ${feature.iconColor}`}
                >
                  <Icon size={28} />
                </div>

                {/* Title */}
                <h3 className="mb-4 text-xl font-semibold text-gray-900 dark:text-gray-100">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-[15px] leading-7 text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}