import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import Link from "next/link";
import { Mail, Phone, ExternalLink } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 container mx-auto px-6 max-w-3xl pt-32 pb-24">
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight mb-6">Reach Out</h1>
        <p className="text-lg text-muted-foreground mb-12 leading-relaxed">
          I&apos;m currently open for new opportunities, collaboration, and technical conversations. Feel free to connect with me through any of the channels below.
        </p>
        
        <div className="grid gap-6">
          <Link href="tel:8623873112" className="group flex flex-col sm:flex-row sm:items-center justify-between p-6 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors">
            <div className="flex items-center gap-4 mb-4 sm:mb-0">
              <div className="p-3 rounded-full bg-white/5 text-foreground group-hover:bg-foreground group-hover:text-background transition-colors">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-medium text-foreground">Phone</h3>
                <p className="text-sm text-muted-foreground mt-1">862-387-3112</p>
              </div>
            </div>
            <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors hidden sm:flex items-center gap-1">Call <ExternalLink className="w-3 h-3" /></span>
          </Link>
          
          <Link href="mailto:k21december@gmail.com" className="group flex flex-col sm:flex-row sm:items-center justify-between p-6 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors">
            <div className="flex items-center gap-4 mb-4 sm:mb-0">
              <div className="p-3 rounded-full bg-white/5 text-foreground group-hover:bg-foreground group-hover:text-background transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-medium text-foreground">Personal Email</h3>
                <p className="text-sm text-muted-foreground mt-1">k21december@gmail.com</p>
              </div>
            </div>
            <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors hidden sm:flex items-center gap-1">Email <ExternalLink className="w-3 h-3" /></span>
          </Link>
          
          <Link href="mailto:somwanshi.k@neu.edu" className="group flex flex-col sm:flex-row sm:items-center justify-between p-6 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors">
            <div className="flex items-center gap-4 mb-4 sm:mb-0">
              <div className="p-3 rounded-full bg-white/5 text-foreground group-hover:bg-foreground group-hover:text-background transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-medium text-foreground">Northeastern Email</h3>
                <p className="text-sm text-muted-foreground mt-1">somwanshi.k@neu.edu</p>
              </div>
            </div>
            <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors hidden sm:flex items-center gap-1">Email <ExternalLink className="w-3 h-3" /></span>
          </Link>
          
          <Link href="https://www.linkedin.com/in/krishaan-somwanshi-827061259/" target="_blank" className="group flex flex-col sm:flex-row sm:items-center justify-between p-6 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors">
            <div className="flex items-center gap-4 mb-4 sm:mb-0">
              <div className="p-3 rounded-full bg-white/5 text-foreground group-hover:bg-foreground group-hover:text-background transition-colors">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </div>
              <div>
                <h3 className="font-medium text-foreground">LinkedIn</h3>
                <p className="text-sm text-muted-foreground mt-1">linkedin.com/in/krishaan-somwanshi</p>
              </div>
            </div>
            <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors hidden sm:flex items-center gap-1">Connect <ExternalLink className="w-3 h-3" /></span>
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
