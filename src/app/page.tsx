import Link from "next/link";
import type { Metadata } from "next";
import { FolderGit2 } from "lucide-react";
import { projects } from "@/data/projects";
import { BentoDashboard } from "@/components/bento/bento-dashboard";
import { SvsuTeamsSection } from "@/components/sections/svsu-teams-section";
import { CertificationsSection } from "@/components/sections/certifications-section";
import { TimelineSection } from "@/components/sections/timeline-section";
import { GitHubSection } from "@/components/sections/github-section";
import { ContactSection } from "@/components/sections/contact-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { AmbientBackground, FlashCards, ProjectExplorer, ScrollProgress } from "@/components/portfolio-interactions";

export const metadata: Metadata = {
  title: "Rohan Naagar | Cybersecurity Student & Web Developer",
  description:
    "Rohan Naagar is a cybersecurity student and freelance web designer/developer in Gurugram, India, building responsive web experiences and learning security through responsible practice.",
  alternates: { canonical: "/" },
};

export default function Page() {
  return (
    <>
      <ScrollProgress />
      <AmbientBackground />

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <SiteHeader />

        <main className="py-6">
          {/* Bento Dashboard Container (matching reference screenshot) */}
          <BentoDashboard />

          {/* Full Case Studies / Project Explorer (anchored by "View Works") */}
          <section id="projects" className="py-12 sm:py-16 border-t border-white/[0.08]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-mono text-[var(--primary)] uppercase tracking-widest mb-1.5">
                  <FolderGit2 className="w-4 h-4 text-[var(--primary)]" />
                  <span>01 / SELECTED CASE STUDIES</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold font-sans text-white tracking-tight">
                  Projects &amp; Live Deployments
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-zinc-400 max-w-sm">
                Factual case studies of live security platforms, experiments, and technical web initiatives.
              </p>
            </div>
            <ProjectExplorer projects={projects} />
          </section>

          <div className="border-t border-white/[0.08]">
            <FlashCards />
          </div>

          {/* New Section: SVSU Teams (Homelanders & Techvengers) */}
          <div className="border-t border-white/[0.08]">
            <SvsuTeamsSection />
          </div>

          {/* Below Bento: Certifications Section */}
          <div className="border-t border-white/[0.08]">
            <CertificationsSection />
          </div>

          {/* Below Bento: Experience & Education Timeline */}
          <div className="border-t border-white/[0.08]">
            <TimelineSection />
          </div>

          {/* Below Bento: GitHub Activity & Repositories */}
          <div className="border-t border-white/[0.08]">
            <GitHubSection />
          </div>

          {/* Below Bento: Contact Section */}
          <div className="border-t border-white/[0.08]">
            <ContactSection />
          </div>
        </main>

        <SiteFooter />
        {/* Legacy footer replaced by shared site footer. */}
        <footer className="hidden">
          <div className="flex items-center gap-2">
            <img src="/irncyber-mark.svg" alt="" aria-hidden="true" className="w-5 h-5 object-contain" />
            <span className="font-semibold text-zinc-300">
              IRNCyber<span className="text-[var(--primary)]">.</span>
            </span>
            <span>— Built with care in Gurugram, India.</span>
          </div>
          <a
            href="#bento-dashboard"
            className="text-zinc-400 hover:text-[var(--primary)] transition-colors"
          >
            Back to top ↑
          </a>
        </footer>
      </div>
    </>
  );
}
