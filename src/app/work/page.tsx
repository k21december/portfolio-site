"use client"

import { useState } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { getAllProjects } from "@/data/projects";
import { ProjectCard } from "@/components/ui/project-card";
import { Category } from "@/types/portfolio";
import { cn } from "@/lib/utils";

export default function WorkPage() {
  const [filter, setFilter] = useState<Category | "All">("All");
  const projects = getAllProjects();

  const filteredProjects = projects.filter((p) => filter === "All" || p.category === filter);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 container mx-auto px-6 max-w-5xl pt-32 pb-24">
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight mb-6">Work</h1>
        <p className="text-lg text-muted-foreground mb-12 max-w-2xl">
          A collection of software applications, hardware systems, and research models I&apos;ve worked on.
        </p>

        <div className="flex bg-white/5 p-1.5 rounded-xl border border-white/10 w-fit mb-12">
          {(["All", "Software", "Hardware"] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={cn(
                "px-6 py-2 rounded-lg text-sm font-medium transition-all duration-300 relative",
                filter === cat
                  ? "text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground hover:bg-white/5"
              )}
            >
              {filter === cat && (
                <div className="absolute inset-0 bg-white/10 border border-white/10 rounded-lg -z-10 shadow-[0_0_15px_-3px_oklch(0.98_0_0_/_0.1)]"></div>
              )}
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
