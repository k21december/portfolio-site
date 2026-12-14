"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
];

export function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-background/60 backdrop-blur-md">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between max-w-5xl">
        <Link href="/" className="text-base sm:text-xl font-medium tracking-tight whitespace-nowrap hover:text-primary transition-colors">
          Krishaan Somwanshi
        </Link>
        <nav className="flex items-center gap-4 sm:gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link href="/contact" className={cn(buttonVariants({ variant: "outline" }), "rounded-full border-white/10 hover:bg-white/10")}>
            Reach Out
          </Link>
        </nav>
      </div>
    </header>
  );
}
