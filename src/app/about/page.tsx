import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const SKILLS = [
  {
    category: "Electrical Engineering",
    items: ["Circuit Analysis (DC/AC)", "Power Systems", "Signal Measurement", "Component-Level Debugging"]
  },
  {
    category: "Lab & Hardware",
    items: ["Oscilloscope", "Digital Multimeter (DMM)", "Soldering", "Circuit Prototyping", "PCB Design", "Breadboarding"]
  },
  {
    category: "Embedded Systems",
    items: ["ESP32", "Arduino", "Raspberry Pi", "Microcontrollers", "PWM Control", "Real-Time Systems", "Sensor Integration"]
  },
  {
    category: "Modeling & Control",
    items: ["State-Space Models", "Kalman Filtering", "Particle Filtering", "PID Control", "Time-Series Analysis"]
  },
  {
    category: "Programming",
    items: ["Python", "MATLAB", "JavaScript", "SQL", "TypeScript"]
  },
  {
    category: "Tools",
    items: ["Git", "Linux", "SolidWorks", "Onshape", "Tailwind CSS", "Next.js / React"]
  }
];

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 container mx-auto px-6 max-w-3xl pt-32 pb-24">
        
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-foreground mb-8">About</h1>
        
        <section className="mb-16">
          <p className="text-lg text-muted-foreground leading-relaxed">
            I’m an Electrical and Computer Engineering student at Northeastern University with a minor in Accounting. My work spans embedded systems, robotics, control, hardware integration, and full-stack product development, alongside data science research involving state-space models, Kalman filtering, and longitudinal biological data.
          </p>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-semibold tracking-tight mb-6 flex items-center gap-4">
            Experience
            <div className="flex-1 h-px bg-white/10"></div>
          </h2>
          <div className="space-y-10">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-2">
                <h3 className="text-xl font-medium text-foreground">Harvard Medical School</h3>
                <span className="text-sm text-muted-foreground">AI & Systems Modeling Intern</span>
              </div>
              <ul className="space-y-2 mt-4">
                {[
                  "Built 10+ state-space models using Kalman and particle filtering",
                  "Estimated biological age using clinical and biological data",
                  "Worked with large longitudinal time-series datasets",
                  "Evaluated predictive performance against future health outcomes",
                  "Focused on applied modeling, data pipelines, and predictive systems"
                ].map((item, i) => (
                  <li key={i} className="flex items-start">
                    <span className="mr-3 mt-2 flex h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/40"></span>
                    <span className="text-muted-foreground leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-2">
                <h3 className="text-xl font-medium text-foreground">MP Engineers</h3>
                <span className="text-sm text-muted-foreground">Intern</span>
              </div>
              <ul className="space-y-2 mt-4">
                {[
                  "Exposure to electrical systems design",
                  "Technical drawing and blueprint review",
                  "Validation under real operating conditions",
                  "Troubleshooting and workflow optimization",
                  "Practical engineering and systems exposure"
                ].map((item, i) => (
                  <li key={i} className="flex items-start">
                    <span className="mr-3 mt-2 flex h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/40"></span>
                    <span className="text-muted-foreground leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              As a builder, I also develop full-stack product systems and technical prototypes. I enjoy working across both software architecture and hardware engineering to create complete, working solutions.
            </p>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-semibold tracking-tight mb-6 flex items-center gap-4">
            Education
            <div className="flex-1 h-px bg-white/10"></div>
          </h2>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-6 border border-white/10 rounded-2xl bg-white/5">
            <div>
              <h3 className="text-lg font-medium text-foreground">Northeastern University</h3>
              <p className="text-muted-foreground mt-1">B.S. Electrical and Computer Engineering</p>
              <p className="text-muted-foreground text-sm">Minor in Accounting</p>
            </div>
            <div className="mt-4 sm:mt-0 text-right">
              <span className="inline-flex px-3 py-1 bg-white/10 text-foreground text-sm font-medium rounded-full">Expected May 2029</span>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-semibold tracking-tight mb-8 flex items-center gap-4">
            Skills
            <div className="flex-1 h-px bg-white/10"></div>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
            {SKILLS.map((skillGroup) => (
              <div key={skillGroup.category}>
                <h3 className="text-sm font-medium tracking-wide uppercase text-foreground/60 mb-4">{skillGroup.category}</h3>
                <ul className="flex flex-wrap gap-2">
                  {skillGroup.items.map((item) => (
                    <li key={item} className="px-3 py-1.5 bg-background border border-white/10 rounded-lg text-sm text-muted-foreground">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-semibold tracking-tight mb-6 flex items-center gap-4">
            Awards & Highlights
            <div className="flex-1 h-px bg-white/10"></div>
          </h2>
          <ul className="space-y-4">
            <li className="flex justify-between items-center p-4 border border-white/10 rounded-xl bg-white/5">
              <span className="font-medium text-foreground">M3 Math Modeling Competition</span>
              <span className="text-sm text-foreground/60">Top 20 Worldwide</span>
            </li>
            <li className="flex justify-between items-center p-4 border border-white/10 rounded-xl bg-white/5">
              <span className="font-medium text-foreground">FBLA Competition</span>
              <span className="text-sm text-foreground/60">National Top 20</span>
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold tracking-tight mb-6 flex items-center gap-4">
            Links
            <div className="flex-1 h-px bg-white/10"></div>
          </h2>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="https://github.com/k21december" target="_blank" className="flex-1 flex items-center justify-between p-4 border border-white/10 rounded-xl hover:bg-white/5 transition-colors group">
              <span className="font-medium text-foreground">GitHub</span>
              <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
            </Link>
            <Link href="https://www.linkedin.com/in/krishaan-somwanshi-827061259/" target="_blank" className="flex-1 flex items-center justify-between p-4 border border-white/10 rounded-xl hover:bg-white/5 transition-colors group">
              <span className="font-medium text-foreground">LinkedIn</span>
              <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
            </Link>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
