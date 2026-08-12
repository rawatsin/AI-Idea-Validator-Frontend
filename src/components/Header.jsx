"use client";

import Link from "next/link";
import { Menu, X, Lightbulb } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const router = useRouter();
  const { user, logout, isAuthenticated } = useAuth();
  const [open, setOpen] = useState(false);
  const navLinks = [
    { name: "Features", href: "#features" },
    { name: "How it works", href: "#how-it-works" },
    { name: "Pricing", href: "#" },
  ];
  const handleLogout = async () => { await logout(); setOpen(false); router.push("/"); };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between rounded-2xl border border-border/80 bg-background/85 px-4 shadow-lg shadow-foreground/5 backdrop-blur-xl sm:px-5">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/20"><Lightbulb size={18} /></span>
          <span className="text-sm font-semibold tracking-tight sm:text-base">Idea Validator</span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((item) => <Link key={item.name} href={item.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">{item.name}</Link>)}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          {!isAuthenticated ? <><Link href="/login" className="px-2 text-sm font-medium text-muted-foreground hover:text-foreground">Sign in</Link><Link href="/register" className="rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-transform hover:-translate-y-0.5">Get started</Link></> : <><Link href="/dashboard" className="text-sm font-medium text-muted-foreground hover:text-foreground">Dashboard</Link><button onClick={handleLogout} className="text-sm font-medium text-muted-foreground hover:text-foreground">Log out</button></>}
        </div>
        <button onClick={() => setOpen(!open)} className="rounded-xl border border-border p-2 text-muted-foreground md:hidden" aria-label="Toggle menu">{open ? <X size={20} /> : <Menu size={20} />}</button>
      </div>
      {open && <div className="mx-auto mt-2 max-w-7xl rounded-2xl border border-border bg-card p-5 shadow-xl md:hidden"><div className="flex flex-col gap-4">{navLinks.map((item) => <Link key={item.name} href={item.href} onClick={() => setOpen(false)} className="text-sm text-muted-foreground">{item.name}</Link>)}<div className="flex items-center justify-between border-t border-border pt-4"><span className="text-sm text-muted-foreground">Theme</span><ThemeToggle /></div>{!isAuthenticated ? <><Link href="/login" onClick={() => setOpen(false)} className="rounded-xl border border-border px-4 py-3 text-center text-sm font-semibold">Sign in</Link><Link href="/register" onClick={() => setOpen(false)} className="rounded-xl bg-primary px-4 py-3 text-center text-sm font-semibold text-primary-foreground">Get started</Link></> : <><Link href="/dashboard" onClick={() => setOpen(false)} className="rounded-xl border border-border px-4 py-3 text-center text-sm font-semibold">Dashboard</Link><button onClick={handleLogout} className="rounded-xl bg-muted px-4 py-3 text-sm font-semibold">Log out</button></>}</div></div>}
    </header>
  );
}
