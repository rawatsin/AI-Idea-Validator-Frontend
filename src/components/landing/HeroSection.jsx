import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  BrainCircuit,
  TrendingUp,
  ShieldCheck,
  Check,
} from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-white pt-36 pb-24 dark:bg-gray-950">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50/50 via-white to-white dark:from-blue-950/30 dark:via-gray-950 dark:to-gray-950" />
      
      {/* Decorative grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02] dark:opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />
      <div 
        className="absolute inset-0 hidden opacity-[0.03] dark:block"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center px-6">

        {/* Badge */}
        <div className="mb-8 flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 dark:border-blue-800/60 dark:bg-blue-950/50 dark:text-blue-300">
          <Sparkles size={16} className="text-blue-600 dark:text-blue-400" />
          AI-Powered Startup Validation Platform
        </div>

        {/* Heading */}
        <h1 className="max-w-5xl text-center text-5xl font-semibold leading-tight tracking-tight text-gray-900 md:text-7xl dark:text-white">
          Validate Your
          <span className="text-blue-600 dark:text-blue-400"> Startup Ideas </span>
          Before You Build
        </h1>

        {/* Subtitle */}
        <p className="mt-8 max-w-3xl text-center text-lg leading-8 text-gray-600 md:text-xl dark:text-gray-400">
          Get instant AI-powered feedback on your business ideas.
          Discover strengths, weaknesses, risks, market opportunities,
          and actionable recommendations—all in seconds.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/register"
            className="group flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-8 py-4 text-[15px] font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-600/30 dark:bg-blue-500 dark:shadow-blue-500/25 dark:hover:bg-blue-600"
          >
            Get Started Free
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" />
          </Link>

          <Link
            href="#features"
            className="rounded-xl border border-gray-200 bg-white px-8 py-4 text-[15px] font-semibold text-gray-700 shadow-sm transition-all hover:border-gray-300 hover:bg-gray-50 hover:shadow-md dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300 dark:hover:border-gray-700 dark:hover:bg-gray-800"
          >
            Learn More
          </Link>
        </div>

        {/* Dashboard Preview */}
        <div className="mt-24 w-full max-w-6xl rounded-2xl border border-gray-200 bg-white p-8 shadow-2xl shadow-gray-200/50 dark:border-gray-800 dark:bg-gray-900/50 dark:shadow-gray-950/50">

          {/* Top */}
          <div className="mb-8 flex flex-col gap-4 border-b border-gray-200 pb-6 sm:flex-row sm:items-center sm:justify-between dark:border-gray-800">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
                AI Validation Report
              </h3>

              <p className="mt-2 text-[15px] text-gray-500 dark:text-gray-400">
                Idea: AI Resume Builder for Students
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-full bg-green-50 px-5 py-2 font-semibold text-green-700 dark:bg-green-950/50 dark:text-green-400">
              <Check size={18} className="text-green-600 dark:text-green-400" />
              Score 8.8 / 10
            </div>
          </div>

          {/* Cards */}
          <div className="grid gap-6 md:grid-cols-3">

            <div className="rounded-xl border border-gray-200 bg-gray-50/50 p-6 transition-all hover:border-gray-300 hover:shadow-md dark:border-gray-800 dark:bg-gray-800/50 dark:hover:border-gray-700 dark:hover:shadow-gray-900/50">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/30">
                <BrainCircuit className="text-blue-600 dark:text-blue-400" size={24} />
              </div>

              <h4 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">
                AI Analysis
              </h4>

              <p className="text-[15px] leading-relaxed text-gray-600 dark:text-gray-400">
                Strong product-market fit with clear value proposition
                for students and fresh graduates.
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-gray-50/50 p-6 transition-all hover:border-gray-300 hover:shadow-md dark:border-gray-800 dark:bg-gray-800/50 dark:hover:border-gray-700 dark:hover:shadow-gray-900/50">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900/30">
                <TrendingUp className="text-green-600 dark:text-green-400" size={24} />
              </div>

              <h4 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">
                Opportunity
              </h4>

              <p className="text-[15px] leading-relaxed text-gray-600 dark:text-gray-400">
                Growing demand for AI career tools creates strong
                market potential with subscription revenue.
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-gray-50/50 p-6 transition-all hover:border-gray-300 hover:shadow-md dark:border-gray-800 dark:bg-gray-800/50 dark:hover:border-gray-700 dark:hover:shadow-gray-900/50">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-orange-100 dark:bg-orange-900/30">
                <ShieldCheck className="text-orange-600 dark:text-orange-400" size={24} />
              </div>

              <h4 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">
                Risks
              </h4>

              <p className="text-[15px] leading-relaxed text-gray-600 dark:text-gray-400">
                Competitive landscape is crowded. Focus on niche users
                and differentiation.
              </p>
            </div>

          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid w-full max-w-5xl grid-cols-2 gap-8 text-center md:grid-cols-4">

          <div>
            <h3 className="text-4xl font-semibold text-blue-600 dark:text-blue-400">
              500+
            </h3>

            <p className="mt-2 text-[15px] text-gray-600 dark:text-gray-400">
              Ideas Validated
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-semibold text-blue-600 dark:text-blue-400">
              95%
            </h3>

            <p className="mt-2 text-[15px] text-gray-600 dark:text-gray-400">
              Accuracy Score
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-semibold text-blue-600 dark:text-blue-400">
              10s
            </h3>

            <p className="mt-2 text-[15px] text-gray-600 dark:text-gray-400">
              Average Analysis
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-semibold text-blue-600 dark:text-blue-400">
              24/7
            </h3>

            <p className="mt-2 text-[15px] text-gray-600 dark:text-gray-400">
              AI Assistant
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}