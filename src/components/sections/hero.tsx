"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="min-h-[85vh] flex flex-col justify-center relative">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/[0.04] via-background to-background"></div>
      <div className="space-y-6 max-w-3xl">
        <h1 className="text-5xl sm:text-7xl font-semibold tracking-tight text-foreground leading-[1.1]">
          Software Engineer & <span className="text-white/60">Quantitative</span> Developer
        </h1>
        <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl">
          Building systems across quantitative modeling, machine learning, and full-stack software.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <Link href="/work" className={cn(buttonVariants({ size: "lg" }), "rounded-full h-12 px-8 font-medium bg-foreground text-background hover:bg-foreground/90")}>
            View Work <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
