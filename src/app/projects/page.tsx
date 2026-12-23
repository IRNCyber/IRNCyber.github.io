import type { Metadata } from "next";
import { ArrowUpRight, Code2, FolderGit2, Github, ShieldCheck, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ProjectExplorer } from "@/components/portfolio-interactions";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected software, web development, AI, and cybersecurity projects by Rohan Naagar.",
  alternates: { canonical: "/projects/" },
};

const focusAreas = [
  { label: "Engineering", detail: "Web platforms and practical software", icon: Code2 },
  { label: "Cybersecurity", detail: "Defensive security and research", icon: ShieldCheck },
  { label: "Experiments", detail: "AI, automation and new ideas", icon: Sparkles },
];

export default function ProjectsPage() {
  const featured = projects.filter((project) => project.featured).length;
  return (
    <main id="top" className="relative min-h-screen">
      <SiteHeader />
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-16 lg:px-8">
        <section className="relative overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--card)] px-6 py-9 shadow-sm sm:px-10 sm:py-12">
          <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full bg-[var(--primary)]/10 blur-3xl" />
          <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--primary)]/25 bg-[var(--primary)]/10 px-3 py-1.5 text-[11px] font-mono uppercase tracking-[.18em] text-[var(--primary)]"><FolderGit2 className="h-3.5 w-3.5" /> Portfolio / 02</p>
              <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl lg:text-6xl">Projects built to <span className="text-[var(--primary)]">solve real problems.</span></h1>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-[var(--muted-foreground)] sm:text-base">A collection of software, web experiences, cybersecurity initiatives and experiments. Explore the work, the thinking behind it, and the tools used to bring each idea to life.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#project-library" className="inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition hover:brightness-95">Explore projects <ArrowUpRight className="h-4 w-4" /></a>
                <a href="https://github.com/IRNCyber" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-5 py-3 text-sm font-semibold text-[var(--foreground)] transition hover:border-[var(--primary)]"><Github className="h-4 w-4" /> GitHub profile</a>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:min-w-[250px]">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--muted)] p-4"><p className="text-3xl font-bold tabular-nums text-[var(--foreground)]">{projects.length.toString().padStart(2,"0")}</p><p className="mt-1 text-xs text-[var(--muted-foreground)]">Listed projects</p></div>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--muted)] p-4"><p className="text-3xl font-bold tabular-nums text-[var(--foreground)]">{featured.toString().padStart(2,"0")}</p><p className="mt-1 text-xs text-[var(--muted-foreground)]">Featured work</p></div>
            </div>
          </div>
        </section>

        <section className="mt-6 grid gap-3 sm:grid-cols-3">
          {focusAreas.map(({label,detail,icon:Icon}) => <div key={label} className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--primary)]/10 text-[var(--primary)]"><Icon className="h-5 w-5" /></span><span><strong className="block text-sm text-[var(--foreground)]">{label}</strong><span className="mt-0.5 block text-xs text-[var(--muted-foreground)]">{detail}</span></span></div>)}
        </section>

        <section id="project-library" className="mt-12 scroll-mt-24">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div><p className="text-xs font-mono uppercase tracking-[.18em] text-[var(--primary)]">The work / Browse library</p><h2 className="mt-2 text-2xl font-bold text-[var(--foreground)] sm:text-3xl">Selected projects</h2></div>
            <p className="max-w-md text-xs leading-6 text-[var(--muted-foreground)]">Filter by discipline. Open a live project or source repository for more detail.</p>
          </div>
          <div className="rounded-[1.75rem] border border-[var(--border)] bg-[var(--card)] p-3 shadow-sm sm:p-6">
            <ProjectExplorer projects={projects} />
          </div>
        </section>
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[var(--primary)]/20 bg-[var(--primary)]/5 p-5 sm:flex-row sm:items-center sm:p-6">
          <div><p className="text-sm font-semibold text-[var(--foreground)]">Have an interesting problem to solve?</p><p className="mt-1 text-xs text-[var(--muted-foreground)]">I’m open to thoughtful collaborations and practical project ideas.</p></div>
          <a href="/contact/" className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 py-2.5 text-xs font-semibold text-[var(--foreground)] hover:border-[var(--primary)]">Start a conversation <ArrowUpRight className="h-3.5 w-3.5" /></a>
        </div>
      </div>
      <SiteFooter />
    </main>
  );
}
