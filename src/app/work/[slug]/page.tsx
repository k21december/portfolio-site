import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { getProjectBySlug, getAllProjects } from "@/data/projects";
import { Badge } from "@/components/ui/badge";
import { Metadata } from "next";

export function generateStaticParams() {
  // flight-controller has its own static route at /work/flight-controller.
  return getAllProjects().filter((p) => p.slug !== "flight-controller").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  return {
    title: project ? `${project.title} | Portfolio` : "Project Not Found",
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const hasHeroImage = project.imagePaths && project.imagePaths.length > 0;
  const heroImage = hasHeroImage ? project.imagePaths[0] : null;

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 container mx-auto px-6 max-w-4xl pt-32 pb-24">
        <Link href="/work" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mb-8">
          <ArrowLeft className="mr-2 w-4 h-4" /> Back to work
        </Link>

        <div className="space-y-6 mb-12">
          <div className="flex items-center gap-3 mb-4">
            <Badge variant="secondary" className="bg-white/10 text-foreground hover:bg-white/20 border-none px-3 py-1 text-sm font-medium">
              {project.category}
            </Badge>
            <Badge variant="secondary" className="bg-white/5 text-muted-foreground hover:bg-white/10 border-none px-3 py-1 text-sm font-medium inline-flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-foreground opacity-20"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-foreground/60"></span>
              </span>
              {project.status}
            </Badge>
          </div>
          <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-foreground leading-[1.1]">
            {project.title}
          </h1>
          <p className="text-xl sm:text-2xl text-muted-foreground leading-relaxed max-w-3xl">
            {project.shortTagline}
          </p>
        </div>

        {heroImage && (
          <div className="relative aspect-[2/1] w-full bg-white/5 rounded-3xl overflow-hidden mb-16 border border-white/10 shadow-2xl">
            <Image
              src={heroImage}
              alt={project.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-[1fr_300px] gap-16">
          <div className="space-y-16">
            <section>
              <h2 className="text-2xl font-semibold tracking-tight mb-6">Overview</h2>
              <div className="prose prose-invert prose-lg text-muted-foreground leading-relaxed">
                {project.fullExplanation.split('\n\n').map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold tracking-tight mb-6">Key Features</h2>
              <ul className="space-y-4">
                {project.keyFeatures.map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <span className="mr-4 mt-1.5 flex h-2 w-2 shrink-0 rounded-full bg-foreground/40"></span>
                    <span className="text-lg text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </section>

            {project.workingFeatures && project.workingFeatures.length > 0 && (
              <section>
                <h2 className="text-2xl font-semibold tracking-tight mb-6">Working Today</h2>
                <ul className="space-y-4">
                  {project.workingFeatures.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <span className="mr-4 mt-1.5 flex h-2 w-2 shrink-0 rounded-full bg-emerald-400/60"></span>
                      <span className="text-lg text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {project.plannedFeatures && project.plannedFeatures.length > 0 && (
              <section>
                <h2 className="text-2xl font-semibold tracking-tight mb-6">Planned / Roadmap</h2>
                <ul className="space-y-4">
                  {project.plannedFeatures.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <span className="mr-4 mt-1.5 flex h-2 w-2 shrink-0 rounded-full border border-foreground/30"></span>
                      <span className="text-lg text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section>
              <h2 className="text-2xl font-semibold tracking-tight mb-6">Why It Matters</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {project.whyItMatters}
              </p>
            </section>

            {project.imagePaths && project.imagePaths.length > 1 && (
              <section className="pt-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {project.imagePaths.slice(1).map((img, i) => (
                    <div key={i} className="relative aspect-video w-full bg-white/5 rounded-2xl overflow-hidden border border-white/10 group">
                      <Image src={img} alt={`${project.title} preview ${i + 1}`} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          <aside className="space-y-10">
            <div>
              <h3 className="text-xs font-semibold text-foreground/50 uppercase tracking-widest mb-4">Tech Stack</h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span key={tech} className="text-sm font-medium text-foreground bg-white/5 px-3 py-1.5 rounded-lg border border-white/10 shadow-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {project.links && project.links.length > 0 && (
              <div>
                <h3 className="text-xs font-semibold text-foreground/50 uppercase tracking-widest mb-4">Links</h3>
                <div className="flex flex-col gap-3">
                  {project.links.map((link) => (
                    <Link key={link.url} href={link.url} target="_blank" className="text-foreground hover:bg-white/5 border border-white/10 rounded-xl px-4 py-3 inline-flex items-center justify-between transition-colors">
                      <span className="font-medium">{link.label}</span>
                      <ArrowUpRight className="text-muted-foreground w-4 h-4" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}
