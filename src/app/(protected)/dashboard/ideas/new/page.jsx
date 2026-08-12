"use client";

import { useState } from "react";
import { Lightbulb, ArrowRight } from "lucide-react";
import { analyzeIdea } from "@/lib/api/idea.api";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function NewIdeaPage() {
  const [errors, setErrors] = useState({});
  const router = useRouter();
  const [loading, setLoading] = useState(false);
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

  const validateForm = () => {
    const errors = {};

    if (formData.title.trim().length < 5) {
      errors.title = "Title must be at least 5 characters.";
    } else if (formData.title.trim().length > 100) {
      errors.title = "Title cannot exceed 100 characters.";
    }

    if (formData.pitch.trim().length < 15) {
      errors.pitch = "Pitch must be at least 15 characters.";
    } else if (formData.pitch.trim().length > 200) {
      errors.pitch = "Pitch cannot exceed 200 characters.";
    }

    if (formData.problem.trim().length < 20) {
      errors.problem = "Problem must be at least 20 characters.";
    } else if (formData.problem.trim().length > 1000) {
      errors.problem = "Problem cannot exceed 1000 characters.";
    }

    if (formData.solution.trim().length < 20) {
      errors.solution = "Solution must be at least 20 characters.";
    } else if (formData.solution.trim().length > 1000) {
      errors.solution = "Solution cannot exceed 1000 characters.";
    }

    if (formData.targetAudience.trim().length < 5) {
      errors.targetAudience = "Target audience must be at least 5 characters.";
    } else if (formData.targetAudience.trim().length > 500) {
      errors.targetAudience = "Target audience cannot exceed 500 characters.";
    }

    setErrors(errors);

    return Object.keys(errors).length === 0;
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    try {
      const res = await analyzeIdea(formData);

      toast.success(res.message);

      router.push(`/dashboard/ideas/${res.data.id}`);
    } catch (error) {
      if (error.errors) {
        const backendErrors = {};

        error.errors.forEach((err) => {
          backendErrors[err.path[0]] = err.message;
        });

        setErrors(backendErrors);
      } else {
        toast.error(error.message || "Analysis failed");
      }
    } finally {
      setLoading(false);
    }
  };

  // Consistent styling constants with dark mode variants
  const labelClass = "mb-2 block text-sm font-medium text-foreground dark:text-gray-300";
  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-foreground placeholder:text-gray-400 outline-none transition-all duration-200 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-500 dark:focus:border-blue-500 dark:focus:bg-gray-900 dark:focus:ring-blue-500/20";
  const textareaClass = `${inputClass} resize-y`;
  const selectClass = `${inputClass} cursor-pointer`;

  return (
    <main className="min-h-screen bg-background py-10 sm:py-16 dark:bg-gray-950">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        {/* Header */}
        <div className="mb-10">
          <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/70 shadow-lg shadow-blue-500/20">
            <Lightbulb className="text-white" size={28} />
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-foreground dark:text-gray-100 sm:text-4xl">
            Submit Your Startup Idea
          </h1>

          <p className="mt-3 max-w-2xl text-base text-gray-600 dark:text-gray-400">
            Tell us about your startup. In the next phase, AI will analyze
            market opportunity, competition, risks, strengths, and provide
            actionable recommendations.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-10 rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8 lg:p-10 dark:border-gray-800 dark:bg-gray-900"
        >
          {/* ================= Core Concept ================= */}
          <section>
            <h2 className="mb-6 text-xl font-semibold text-foreground dark:text-gray-100">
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
                  className={`${inputClass} ${
                    errors.title ? "border-red-500 focus:ring-red-500/20 dark:border-red-500 dark:focus:ring-red-500/20" : ""
                  }`}
                  required
                />

                {errors.title && (
                  <p className="mt-1 text-sm text-red-500 dark:text-red-400">{errors.title}</p>
                )}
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
                  className={`${inputClass} ${
                    errors.pitch ? "border-red-500 focus:ring-red-500/20 dark:border-red-500 dark:focus:ring-red-500/20" : ""
                  }`}
                  required
                />

                {errors.pitch && (
                  <p className="mt-1 text-sm text-red-500 dark:text-red-400">{errors.pitch}</p>
                )}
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
                  className={`${textareaClass} ${
                    errors.problem ? "border-red-500 focus:ring-red-500/20 dark:border-red-500 dark:focus:ring-red-500/20" : ""
                  }`}
                  required
                />

                {errors.problem && (
                  <p className="mt-1 text-sm text-red-500 dark:text-red-400">{errors.problem}</p>
                )}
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
                  className={`${textareaClass} ${
                    errors.solution
                      ? "border-red-500 focus:ring-red-500/20 dark:border-red-500 dark:focus:ring-red-500/20"
                      : ""
                  }`}
                  required
                />

                {errors.solution && (
                  <p className="mt-1 text-sm text-red-500 dark:text-red-400">{errors.solution}</p>
                )}
              </div>
            </div>
          </section>

          {/* ================= Target Market ================= */}
          <section>
            <h2 className="mb-6 text-xl font-semibold text-foreground dark:text-gray-100">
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
                  className={`${textareaClass} ${
                    errors.targetAudience
                      ? "border-red-500 focus:ring-red-500/20 dark:border-red-500 dark:focus:ring-red-500/20"
                      : ""
                  }`}
                  required
                />

                {errors.targetAudience && (
                  <p className="mt-1 text-sm text-red-500 dark:text-red-400">
                    {errors.targetAudience}
                  </p>
                )}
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
            <h2 className="mb-6 text-xl font-semibold text-foreground dark:text-gray-100">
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
            <h2 className="mb-6 text-xl font-semibold text-foreground dark:text-gray-100">
              Business
              <span className="ml-2 text-sm font-normal text-gray-400 dark:text-gray-500">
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
            <h2 className="mb-6 text-xl font-semibold text-foreground dark:text-gray-100">
              Competition
              <span className="ml-2 text-sm font-normal text-gray-400 dark:text-gray-500">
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
            <h2 className="mb-6 text-xl font-semibold text-foreground dark:text-gray-100">
              Validation
              <span className="ml-2 text-sm font-normal text-gray-400 dark:text-gray-500">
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
            <h2 className="mb-6 text-xl font-semibold text-foreground dark:text-gray-100">
              Additional Context
              <span className="ml-2 text-sm font-normal text-gray-400 dark:text-gray-500">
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
          <div className="border-t border-gray-200 pt-8 dark:border-gray-800">
            <button
              disabled={loading}
              type="submit"
              className="group inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-200 hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-600/30 active:scale-[0.98] dark:bg-blue-500 dark:hover:bg-primary dark:shadow-blue-500/20 dark:hover:shadow-blue-500/30"
            >
              {loading ? "Analyzing..." : "Analyze Idea"}
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
              Your idea will be saved privately. Your idea will be analyzed by AI and a detailed validation report will be generated.
            </p>
          </div>
        </form>
      </div>
    </main>
  );
}
