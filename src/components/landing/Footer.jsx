import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 shadow-md shadow-blue-500/20">
                <svg className="h-5 w-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h2 className="text-lg font-semibold tracking-tight text-gray-900 dark:text-gray-100">
                Idea Validator
              </h2>
            </div>

            <p className="mt-4 text-[15px] leading-relaxed text-gray-600 dark:text-gray-400">
              AI-powered startup idea validation to help entrepreneurs make
              informed decisions with confidence.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="mb-4 text-[14px] font-semibold text-gray-900 dark:text-gray-100">
              Product
            </h3>

            <ul className="space-y-3 text-[14px]">
              <li>
                <Link href="#features" className="text-gray-600 dark:text-gray-400 transition-colors hover:text-gray-900 dark:hover:text-gray-100">
                  Features
                </Link>
              </li>

              <li>
                <Link href="#how-it-works" className="text-gray-600 dark:text-gray-400 transition-colors hover:text-gray-900 dark:hover:text-gray-100">
                  How it Works
                </Link>
              </li>

              <li>
                <Link href="/register" className="text-gray-600 dark:text-gray-400 transition-colors hover:text-gray-900 dark:hover:text-gray-100">
                  Get Started
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="mb-4 text-[14px] font-semibold text-gray-900 dark:text-gray-100">
              Resources
            </h3>

            <ul className="space-y-3 text-[14px]">
              <li>
                <Link href="/" className="text-gray-600 dark:text-gray-400 transition-colors hover:text-gray-900 dark:hover:text-gray-100">
                  Documentation
                </Link>
              </li>

              <li>
                <Link href="/" className="text-gray-600 dark:text-gray-400 transition-colors hover:text-gray-900 dark:hover:text-gray-100">
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link href="/" className="text-gray-600 dark:text-gray-400 transition-colors hover:text-gray-900 dark:hover:text-gray-100">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Tech Stack */}
          <div>
            <h3 className="mb-4 text-[14px] font-semibold text-gray-900 dark:text-gray-100">
              Built With
            </h3>

            <ul className="space-y-3 text-[14px] text-gray-600 dark:text-gray-400">
              <li>Next.js</li>
              <li>Express.js</li>
              <li>PostgreSQL</li>
              <li>OpenAI</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-200 dark:border-gray-800 pt-6 text-center text-[13px] text-gray-500 dark:text-gray-400">
          © {new Date().getFullYear()} Idea Validator. All rights reserved.
        </div>
      </div>
    </footer>
  );
}