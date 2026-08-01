"use client";

import Link from "next/link";
import {
  ArrowRight,
  Lightbulb,
  Sparkles,
  Rocket,
  Plus,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="mx-auto max-w-7xl px-6 py-10">
        {/* Welcome */}
        <section className="rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 p-10 text-white shadow-xl dark:shadow-black/20">
          <p className="text-sm font-medium text-blue-100">
            Welcome back
          </p>

          <h1 className="mt-2 text-4xl font-bold">
            Hi, {user?.username || "User"} 👋
          </h1>

          <p className="mt-4 max-w-2xl text-blue-100">
            Validate your startup ideas using AI-powered insights,
            market research, competitor analysis and actionable
            recommendations.
          </p>

          <Link
            href="/dashboard/ideas/new"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-blue-700 transition hover:bg-gray-100 dark:bg-gray-900 dark:text-blue-300 dark:hover:bg-gray-800"
          >
            <Plus size={18} />
            Validate New Idea
          </Link>
        </section>

        {/* Quick Actions */}
        <section className="mt-10">
          <h2 className="mb-5 text-xl font-semibold text-gray-900 dark:text-gray-100">
            Quick Actions
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            <Link
              href="/dashboard/ideas/new"
              className="rounded-2xl border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900 dark:hover:border-gray-700"
            >
              <Lightbulb className="mb-4 text-yellow-500 dark:text-yellow-400" size={34} />

              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                Submit Idea
              </h3>

              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                Describe your startup idea and let AI evaluate it.
              </p>
            </Link>

            <div className="rounded-2xl border bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
              <Sparkles className="mb-4 text-blue-600 dark:text-blue-400" size={34} />

              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                AI Analysis
              </h3>

              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                No analyses yet.
              </p>
            </div>

            <div className="rounded-2xl border bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
              <Rocket className="mb-4 text-green-600 dark:text-green-400" size={34} />

              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                Published Ideas
              </h3>

              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                Nothing published yet.
              </p>
            </div>
          </div>
        </section>

        {/* Recent Ideas */}
        <section className="mt-12 rounded-2xl border bg-white p-8 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                Your Ideas
              </h2>

              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                All of your submitted startup ideas will appear here.
              </p>
            </div>

            <Link
              href="/dashboard/ideas/new"
              className="text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
            >
              View All
            </Link>
          </div>

          <div className="mt-10 rounded-2xl border-2 border-dashed border-gray-200 py-20 text-center dark:border-gray-700">
            <Lightbulb
              className="mx-auto mb-5 text-gray-300 dark:text-gray-600"
              size={52}
            />

            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
              No ideas yet
            </h3>

            <p className="mx-auto mt-3 max-w-md text-gray-500 dark:text-gray-400">
              Start by submitting your first startup idea. AI will
              evaluate its strengths, weaknesses, opportunities,
              risks, and market potential.
            </p>

            <Link
              href="/dashboard/ideas/new"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
            >
              Submit First Idea
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}