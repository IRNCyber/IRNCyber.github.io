import type { Metadata } from "next";
import { FolderGit2, ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ProjectExplorer } from "@/components/portfolio-interactions";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected software, web development, and cybersecurity projects by Rohan Naagar.",
  alternates: { canonical: "/projects/" },
};

export default function ProjectsPage() {
  return (
    <main id="top" className="relative min-h-screen">
      <SiteHeader />
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <p className="mb-4 flex items-center gap-2 text-xs font-mono uppercase tracking-[.2em] text-[var(--primary)]"><FolderGit2 className="h-4 w-4" /> 02 / Selected work</p>
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div><h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">Projects &amp; experiments</h1><p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-400">A selection of web properties, development work, and security-focused initiatives. Explore each project and open its live page or source repository where available.</p></div>
          <a href="https://github.com/IRNCyber" target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[var(--primary)]">GitHub profile <ArrowUpRight className="h-4 w-4" /></a>
        </div>
        <section className="mt-10 rounded-3xl border border-white/[0.08] bg-[#0b1018] p-3 sm:p-6">
          <ProjectExplorer projects={projects} />
        </section>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-white/[0.08] bg-[#0e141d] p-5"><p className="text-xs font-mono text-[var(--primary)]">BUILD</p><h2 className="mt-2 font-semibold text-white">Web experiences</h2><p className="mt-2 text-xs leading-6 text-zinc-400">Responsive interfaces, frontend systems, and practical product work.</p></div>
          <div className="rounded-2xl border border-white/[0.08] bg-[#0e141d] p-5"><p className="text-xs font-mono text-[var(--primary)]">LEARN</p><h2 className="mt-2 font-semibold text-white">Security practice</h2><p className="mt-2 text-xs leading-6 text-zinc-400">Defensive security learning, structured labs, and responsible research.</p></div>
          <div className="rounded-2xl border border-white/[0.08] bg-[#0e141d] p-5"><p className="text-xs font-mono text-[var(--primary)]">COLLABORATE</p><h2 className="mt-2 font-semibold text-white">Open initiatives</h2><p className="mt-2 text-xs leading-6 text-zinc-400">Community projects and collaboration with other builders.</p></div>
        </div>
      </div>
      <SiteFooter />
    </main>
  );
}
