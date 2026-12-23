import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Github, Shield, Code2 } from "lucide-react";
import { projects } from "@/data/projects";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { AmbientBackground, ScrollProgress } from "@/components/portfolio-interactions";

export const metadata: Metadata = {
  title: "Rohan Naagar | Cybersecurity Student & Web Developer",
  description: "Cybersecurity student and freelance web developer building thoughtful web experiences and security prototypes.",
  alternates: { canonical: "/" },
};

export default function Page() {
  const featured = projects.filter((project) => project.featured).slice(0, 3);
  return <><ScrollProgress /><AmbientBackground /><div id="top" className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"><SiteHeader /><main>
    <section className="grid min-h-[65vh] items-center gap-10 py-16 md:grid-cols-[1.2fr_.8fr] md:py-24">
      <div><p className="eyebrow">GURUGRAM, INDIA · OPEN TO COLLABORATION</p><h1 className="mt-5 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-6xl">I build for the web and explore how to keep it secure.</h1><p className="mt-6 max-w-xl text-base leading-7 text-[var(--muted-foreground)]">I’m Rohan, a cybersecurity student and freelance web developer. I create responsive interfaces and build security focused prototypes through responsible practice.</p><div className="mt-8 flex flex-wrap gap-3"><Link href="#featured-work" className="button button-primary">View selected work <ArrowDownRight size={16}/></Link><Link href="/contact/" className="button button-secondary">Email me <ArrowUpRight size={15}/></Link></div></div>
      <div className="grid gap-3 sm:grid-cols-2"><Link href="/projects/" className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5"><Code2 className="text-[var(--primary)]"/><strong className="mt-5 block text-[var(--foreground)]">Web development</strong><span className="mt-2 block text-sm text-[var(--muted-foreground)]">Responsive sites and practical interfaces.</span></Link><Link href="/security-lab/" className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 sm:mt-10"><Shield className="text-[var(--primary)]"/><strong className="mt-5 block text-[var(--foreground)]">Security practice</strong><span className="mt-2 block text-sm text-[var(--muted-foreground)]">Experiments, prototypes, and learning.</span></Link></div>
    </section>
    <section id="featured-work" className="border-t border-[var(--border)] py-14"><div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">SELECTED PROJECTS</p><h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--foreground)]">A few things I’ve built.</h2></div><Link href="/projects/" className="text-sm font-semibold text-[var(--primary)]">All projects <ArrowUpRight className="inline" size={15}/></Link></div><div className="grid gap-4 md:grid-cols-3">{featured.map((project) => <article key={project.title} className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5"><p className="eyebrow">{project.category}</p><h3 className="mt-3 text-lg font-semibold text-[var(--foreground)]">{project.title}</h3><p className="mt-3 text-sm leading-6 text-[var(--muted-foreground)]">{project.outcome}</p><p className="mt-4 text-xs text-[var(--muted-foreground)]">{project.stack.slice(0, 3).join(" · ")}</p>{project.source && <a className="mt-5 inline-flex items-center gap-2 text-sm text-[var(--primary)]" href={project.source} target="_blank" rel="noreferrer">Source <Github size={15}/></a>}</article>)}</div></section>
    <section className="grid gap-4 border-t border-[var(--border)] py-12 sm:grid-cols-3">{[["About", "/about/", "Background, experience, and teams"], ["Services", "/services/", "Ways I can help with a web project"], ["Learning", "/certifications/", "Credentials and ongoing study"]].map(([label, href, text]) => <Link key={href} href={href} className="rounded-xl border border-[var(--border)] p-5 hover:border-[var(--primary)]"><span className="font-semibold text-[var(--foreground)]">{label} <ArrowUpRight className="inline" size={14}/></span><span className="mt-2 block text-sm text-[var(--muted-foreground)]">{text}</span></Link>)}</section>
  </main><SiteFooter /></div></>;
}
