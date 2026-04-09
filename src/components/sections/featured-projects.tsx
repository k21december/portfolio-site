import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProjectCard } from "@/components/ui/project-card";
import { getFeaturedProjects } from "@/data/projects";

export function FeaturedProjects() {
  const featured = getFeaturedProjects();

  return (
    <section id="featured" className="py-24 scroll-mt-16 border-t border-white/5">
      <div className="flex items-center justify-between mb-12">
        <h2 className="text-3xl font-semibold tracking-tight">Featured Work</h2>
        <Link
          href="/projects"
          className="group flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          View all <ArrowRight className="ml-1 w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {featured.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
