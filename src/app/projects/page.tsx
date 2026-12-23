import type { Metadata } from "next";
import { FolderGit2 } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { AmbientBackground, ProjectExplorer, ScrollProgress } from "@/components/portfolio-interactions";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected software, web development, AI, and cybersecurity projects by Rohan Naagar.",
  alternates: { canonical: "/projects/" },
};

export default function ProjectsPage() {
  return (
    <>
      <ScrollProgress />
      <AmbientBackground />
      <div id="top" className="site-shell relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <SiteHeader />
        <main className="py-6">
          <section className="content-section section-wrap" id="project-library">
            <div className="section-heading">
              <div>
                <span className="eyebrow"><FolderGit2 className="mr-1 inline h-3.5 w-3.5" /> PORTFOLIO / SELECTED WORK</span>
                <h1>Projects &amp; live deployments.</h1>
              </div>
              <p>Explore software, web experiences, cybersecurity initiatives and technical experiments. Browse by discipline and open the live project or source repository.</p>
            </div>
            <ProjectExplorer projects={projects} />
          </section>
          <section className="content-section section-wrap border-t border-[var(--border)]" id="collaborate">
            <div className="section-heading">
              <div><span className="eyebrow">OPEN TO COLLABORATION</span><h2>Have an interesting problem to solve?</h2></div>
              <p>I’m open to thoughtful collaborations, practical project ideas and opportunities to build useful things.</p>
            </div>
            <a href="/contact/" className="button button-secondary">Get in touch <span aria-hidden="true">↗</span></a>
          </section>
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
