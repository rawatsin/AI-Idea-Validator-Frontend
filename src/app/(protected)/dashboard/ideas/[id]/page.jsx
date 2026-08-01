"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getIdeaById } from "@/lib/api/idea.api";
import {
  Lightbulb,
  TrendingUp,
  ShieldAlert,
  CheckCircle,
  XCircle,
  Users,
  Sparkles,
} from "lucide-react";

export default function IdeaDetails() {
  const { id } = useParams();

  const [idea, setIdea] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchIdea = async () => {
      try {
        const res = await getIdeaById(id);
        setIdea(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchIdea();
  }, [id]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-50 dark:bg-gray-950">
        <p className="text-lg text-gray-500 dark:text-gray-400">Loading AI report...</p>
      </div>
    );
  }

  if (!idea) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-50 dark:bg-gray-950">
        <p className="text-lg text-gray-500 dark:text-gray-400">Idea not found.</p>
      </div>
    );
  }

  const analysis = idea.analysis;

  const Card = ({ icon, title, children }) => (
    <div className="rounded-2xl border bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <div className="mb-4 flex items-center gap-2">
        {icon}
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          {title}
        </h2>
      </div>
      <div className="text-gray-700 dark:text-gray-300">
        {children}
      </div>
    </div>
  );

  return (
    <main className="min-h-screen bg-gray-50 py-10 dark:bg-gray-950">
      <div className="mx-auto max-w-6xl space-y-8 px-4">

        {/* Header */}
        <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-700 p-8 text-white shadow-xl dark:shadow-black/20">
          <h1 className="text-4xl font-bold">{idea.title}</h1>

          <p className="mt-3 text-lg text-blue-100">
            {idea.pitch}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <span className="rounded-full bg-white/20 px-4 py-2 text-sm font-medium backdrop-blur-sm">
              {idea.businessType}
            </span>

            <span className="rounded-full bg-white/20 px-4 py-2 text-sm font-medium backdrop-blur-sm">
              {idea.stage}
            </span>

            <span className="rounded-full bg-white/20 px-4 py-2 text-sm font-medium backdrop-blur-sm">
              {idea.geography}
            </span>
          </div>
        </div>

        {/* Confidence */}
        <div className="rounded-2xl border bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
              AI Confidence
            </h2>

            <span className="text-3xl font-bold text-blue-600 dark:text-blue-400">
              {Math.round(analysis.confidence * 100)}%
            </span>
          </div>

          <div className="mt-4 h-3 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
            <div
              className="h-full rounded-full bg-blue-600 transition-all duration-500 dark:bg-blue-500"
              style={{
                width: `${analysis.confidence * 100}%`,
              }}
            />
          </div>
        </div>

        {/* Summary */}
        <Card
          icon={<Lightbulb className="text-yellow-500 dark:text-yellow-400" />}
          title="AI Summary"
        >
          <p className="leading-7">
            {analysis.summary}
          </p>
        </Card>

        {/* Market */}
        <Card
          icon={<TrendingUp className="text-green-600 dark:text-green-400" />}
          title="Market Opportunity"
        >
          <p className="leading-7">
            {analysis.marketOpportunity}
          </p>
        </Card>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card
            icon={<CheckCircle className="text-green-600 dark:text-green-400" />}
            title="Strengths"
          >
            <ul className="space-y-3">
              {analysis.strengths.map((item, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="mt-0.5">✅</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card
            icon={<XCircle className="text-red-500 dark:text-red-400" />}
            title="Weaknesses"
          >
            <ul className="space-y-3">
              {analysis.weaknesses.map((item, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="mt-0.5">❌</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card
            icon={<ShieldAlert className="text-orange-500 dark:text-orange-400" />}
            title="Risks"
          >
            <ul className="space-y-3">
              {analysis.risks.map((item, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="mt-0.5">⚠️</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card
            icon={<Users className="text-indigo-500 dark:text-indigo-400" />}
            title="Competitors"
          >
            <ul className="space-y-3">
              {analysis.competitors.map((item, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="mt-0.5 text-indigo-500 dark:text-indigo-400">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        {/* Recommendations */}
        <Card
          icon={<Sparkles className="text-purple-600 dark:text-purple-400" />}
          title="Recommendations"
        >
          <ul className="space-y-4">
            {analysis.recommendations.map((item, index) => (
              <li
                key={index}
                className="rounded-xl bg-purple-50 p-4 dark:bg-purple-900/20"
              >
                <span className="font-semibold text-purple-700 dark:text-purple-300">
                  {index + 1}.
                </span>{" "}
                {item}
              </li>
            ))}
          </ul>
        </Card>

      </div>
    </main>
  );
}