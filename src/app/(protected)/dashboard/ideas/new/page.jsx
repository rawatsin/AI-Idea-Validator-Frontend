"use client";

import { useState } from "react";
import { Lightbulb, ArrowRight } from "lucide-react";

export default function NewIdeaPage() {
  const [formData, setFormData] = useState({
    title: "",
    pitch: "",
    problem: "",
    solution: "",
    targetAudience: "",
    businessType: "",
    geography: "",
    stage: "",
    revenueModel: "",
    price: "",
    competitors: "",
    assumption: "",
    additionalContext: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(formData);
    // TODO: await createIdea(formData)
  };

  // Consistent styling constants
  const labelClass = "mb-2 block text-sm font-medium text-gray-700";
  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 placeholder:text-gray-400 outline-none transition-all duration-200 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10";
  const textareaClass = `${inputClass} resize-y`;
  const selectClass = `${inputClass} cursor-pointer`;

  return (
    <main className="min-h-screen bg-gray-50/50 py-10 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        {/* Header */}
        <div className="mb-10">
          <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/20">
            <Lightbulb className="text-white" size={28} />
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Submit Your Startup Idea
          </h1>

          <p className="mt-3 max-w-2xl text-base text-gray-600">
            Tell us about your startup. In the next phase, AI will analyze
            market opportunity, competition, risks, strengths, and provide
            actionable recommendations.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-10 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10"
        >
          {/* ================= Core Concept ================= */}
          <section>
            <h2 className="mb-6 text-xl font-semibold text-gray-900">
              Core Concept
            </h2>

            <div className="space-y-6">
              <div>
                <label htmlFor="title" className={labelClass}>
                  Idea Title *
                </label>
                <input
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="AI Resume Builder"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label htmlFor="pitch" className={labelClass}>
                  One-line Pitch *
                </label>
                <input
                  id="pitch"
                  name="pitch"
                  value={formData.pitch}
                  onChange={handleChange}
                  placeholder="Generate tailored resumes using AI."
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label htmlFor="problem" className={labelClass}>
                  What problem are you solving? *
                </label>
                <textarea
                  id="problem"
                  rows={4}
                  name="problem"
                  value={formData.problem}
                  onChange={handleChange}
                  placeholder="Describe the pain point..."
                  className={textareaClass}
                  required
                />
              </div>

              <div>
                <label htmlFor="solution" className={labelClass}>
                  What's your proposed solution? *
                </label>
                <textarea
                  id="solution"
                  rows={4}
                  name="solution"
                  value={formData.solution}
                  onChange={handleChange}
                  placeholder="Describe your solution..."
                  className={textareaClass}
                  required
                />
              </div>
            </div>
          </section>

          {/* ================= Target Market ================= */}
          <section>
            <h2 className="mb-6 text-xl font-semibold text-gray-900">
              Target Market
            </h2>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="md:col-span-2">
                <label htmlFor="targetAudience" className={labelClass}>
                  Primary Target Audience *
                </label>
                <textarea
                  id="targetAudience"
                  rows={3}
                  name="targetAudience"
                  value={formData.targetAudience}
                  onChange={handleChange}
                  placeholder="College students, recruiters, startups..."
                  className={textareaClass}
                  required
                />
              </div>

              <div>
                <label htmlFor="businessType" className={labelClass}>
                  Business Type *
                </label>
                <select
                  id="businessType"
                  name="businessType"
                  value={formData.businessType}
                  onChange={handleChange}
                  className={selectClass}
                  required
                >
                  <option value="" disabled>
                    Select Business Type
                  </option>
                  <option value="B2B">B2B</option>
                  <option value="B2C">B2C</option>
                  <option value="D2C">D2C</option>
                  <option value="Marketplace">Marketplace</option>
                  <option value="SaaS">SaaS</option>
                </select>
              </div>

              <div>
                <label htmlFor="geography" className={labelClass}>
                  Geographic Focus *
                </label>
                <select
                  id="geography"
                  name="geography"
                  value={formData.geography}
                  onChange={handleChange}
                  className={selectClass}
                  required
                >
                  <option value="" disabled>
                    Select Region
                  </option>
                  <option value="Global">Global</option>
                  <option value="North America">North America</option>
                  <option value="Europe">Europe</option>
                  <option value="Asia">Asia</option>
                  <option value="India">India</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
          </section>

          {/* ================= Current Status ================= */}
          <section>
            <h2 className="mb-6 text-xl font-semibold text-gray-900">
              Current Status
            </h2>

            <div className="md:max-w-md">
              <label htmlFor="stage" className={labelClass}>
                Current Stage *
              </label>
              <select
                id="stage"
                name="stage"
                value={formData.stage}
                onChange={handleChange}
                className={selectClass}
                required
              >
                <option value="" disabled>
                  Select Stage
                </option>
                <option value="Idea">Idea</option>
                <option value="Prototype">Prototype</option>
                <option value="MVP">MVP</option>
                <option value="Beta">Beta</option>
                <option value="Launched">Launched</option>
                <option value="Scaling">Scaling</option>
              </select>
            </div>
          </section>

          {/* ================= Business (Optional) ================= */}
          <section>
            <h2 className="mb-6 text-xl font-semibold text-gray-900">
              Business
              <span className="ml-2 text-sm font-normal text-gray-400">
                (Optional)
              </span>
            </h2>

            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label htmlFor="revenueModel" className={labelClass}>
                  Revenue Model
                </label>
                <select
                  id="revenueModel"
                  name="revenueModel"
                  value={formData.revenueModel}
                  onChange={handleChange}
                  className={selectClass}
                >
                  <option value="" disabled>
                    Select Revenue Model
                  </option>
                  <option value="Subscription">Subscription</option>
                  <option value="Freemium">Freemium</option>
                  <option value="One Time Purchase">One-Time Purchase</option>
                  <option value="Ads">Advertising</option>
                  <option value="Transaction Fee">Transaction Fee</option>
                  <option value="Enterprise Licensing">
                    Enterprise Licensing
                  </option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="price" className={labelClass}>
                  Estimated Price
                </label>
                <input
                  id="price"
                  type="text"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="$9/month"
                  className={inputClass}
                />
              </div>
            </div>
          </section>

          {/* ================= Competition ================= */}
          <section>
            <h2 className="mb-6 text-xl font-semibold text-gray-900">
              Competition
              <span className="ml-2 text-sm font-normal text-gray-400">
                (Optional)
              </span>
            </h2>

            <div>
              <label htmlFor="competitors" className={labelClass}>
                Main Competitors
              </label>
              <textarea
                id="competitors"
                rows={4}
                name="competitors"
                value={formData.competitors}
                onChange={handleChange}
                placeholder="Mention existing products or companies solving this problem..."
                className={textareaClass}
              />
            </div>
          </section>

          {/* ================= Validation ================= */}
          <section>
            <h2 className="mb-6 text-xl font-semibold text-gray-900">
              Validation
              <span className="ml-2 text-sm font-normal text-gray-400">
                (Optional)
              </span>
            </h2>

            <div>
              <label htmlFor="assumption" className={labelClass}>
                Biggest Assumption
              </label>
              <textarea
                id="assumption"
                rows={4}
                name="assumption"
                value={formData.assumption}
                onChange={handleChange}
                placeholder="What's the biggest assumption that still needs validation?"
                className={textareaClass}
              />
            </div>
          </section>

          {/* ================= Additional Context ================= */}
          <section>
            <h2 className="mb-6 text-xl font-semibold text-gray-900">
              Additional Context
              <span className="ml-2 text-sm font-normal text-gray-400">
                (Optional)
              </span>
            </h2>

            <div>
              <label htmlFor="additionalContext" className={labelClass}>
                Anything else AI should know?
              </label>
              <textarea
                id="additionalContext"
                rows={4}
                name="additionalContext"
                value={formData.additionalContext}
                onChange={handleChange}
                placeholder="Share any extra details that could help generate a better AI analysis..."
                className={textareaClass}
              />
            </div>
          </section>

          {/* ================= Submit ================= */}
          <div className="border-t border-gray-200 pt-8">
            <button
              type="submit"
              className="group inline-flex items-center gap-2 rounded-xl bg-blue-600 px-8 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-200 hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-600/30 active:scale-[0.98]"
            >
              Save Idea
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <p className="mt-4 text-sm text-gray-500">
              Your idea will be saved privately. AI validation will be available
              in the next phase.
            </p>
          </div>
        </form>
      </div>
    </main>
  );
}