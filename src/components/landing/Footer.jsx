import Link from "next/link";
import { Lightbulb } from "lucide-react";
export default function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" className="flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Lightbulb size={18} />
            </span>
            <span className="font-semibold">Idea Validator</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-7 text-muted-foreground">
            A quieter, clearer way to decide what to build next.
          </p>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.16em]">
            Product
          </h3>
          <div className="mt-4 flex flex-col gap-3 text-sm text-muted-foreground">
            <Link href="#features" className="hover:text-foreground">
              Features
            </Link>
            <Link href="#how-it-works" className="hover:text-foreground">
              How it works
            </Link>
            <Link href="/register" className="hover:text-foreground">
              Get started
            </Link>
          </div>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.16em]">
            Resources
          </h3>
          <div className="mt-4 flex flex-col gap-3 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">
              Documentation
            </Link>
            <Link href="/" className="hover:text-foreground">
              Privacy
            </Link>
            <Link href="/" className="hover:text-foreground">
              Terms
            </Link>
          </div>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.16em]">
            Stack
          </h3>
          <div className="mt-4 flex flex-col gap-3 text-sm text-muted-foreground">
            <span>Next.js</span>
            <span>Express.js</span>
            <span>PostgreSQL</span>
            <span>OpenAI</span>
          </div>
        </div>
        <div className="border-t border-border pt-5 text-xs text-muted-foreground sm:col-span-4">
          © {new Date().getFullYear()} Idea Validator. Make the next move count.
        </div>
      </div>
    </footer>
  );
}
