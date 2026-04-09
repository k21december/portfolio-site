import Image from "next/image";
import Link from "next/link";
import { Project } from "@/types/portfolio";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight } from "lucide-react";

export function ProjectCard({ project }: { project: Project }) {
  const image = project.imagePaths && project.imagePaths.length > 0 
    ? project.imagePaths[0] 
    : "/images/placeholder.svg";

  return (
    <Link href={`/work/${project.slug}`} className="group block h-full">
      <div className="flex flex-col h-full rounded-2xl border border-white/5 bg-white/5 overflow-hidden transition-all duration-300 hover:border-white/20 hover:bg-white/10 hover:-translate-y-1 hover:shadow-[0_0_30px_-5px_oklch(0.98_0_0_/_0.1)]">
        <div className="relative aspect-[16/9] w-full bg-white/5 overflow-hidden">
          <Image
            src={image}
            alt={project.title}
            fill
            className="object-contain transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="flex flex-col flex-1 p-6">
          <div className="flex items-center justify-between mb-4">
            <Badge variant="secondary" className="bg-white/10 text-foreground hover:bg-white/20 border-none font-medium px-2.5 py-0.5">
              {project.status}
            </Badge>
            <ArrowUpRight className="w-5 h-5 text-muted-foreground transition-colors group-hover:text-foreground" />
          </div>
          <h3 className="text-xl font-semibold mb-2 tracking-tight">{project.title}</h3>
          <p className="text-sm text-muted-foreground mb-6 flex-1 leading-relaxed">{project.shortSummary}</p>
          <div className="flex flex-wrap gap-2 mt-auto">
            {project.techStack.slice(0, 3).map((tech) => (
              <span key={tech} className="text-xs font-medium text-muted-foreground bg-black/40 px-2.5 py-1 rounded-md border border-white/5">
                {tech}
              </span>
            ))}
            {project.techStack.length > 3 && (
              <span className="text-xs font-medium text-muted-foreground bg-black/40 px-2.5 py-1 rounded-md border border-white/5">
                +{project.techStack.length - 3}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
