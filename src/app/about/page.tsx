import type { Metadata } from "next";
import { ArrowUpRight, Code2, ShieldCheck, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { TimelineSection } from "@/components/sections/timeline-section";
import { CertificationsSection } from "@/components/sections/certifications-section";
import { DATA } from "@/data/resume";

export const metadata: Metadata = {
  title: "About",
  description: "About Rohan Naagar — software development, cybersecurity learning, and current interests.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <main id="top" className="relative min-h-screen">
      <SiteHeader />
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <p className="mb-4 text-xs font-mono uppercase tracking-[.2em] text-[var(--primary)]">01 / About me</p>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_.8fr] lg:items-center">
          <div>
            <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-6xl">Curious by nature.<br /><span className="text-[var(--primary)]">Builder by choice.</span></h1>
            <p className="mt-6 max-w-2xl whitespace-pre-line text-base leading-8 text-zinc-400">{DATA.summary}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="/Resume.pdf" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-[#041310] transition-transform hover:-translate-y-0.5">View résumé <ArrowUpRight className="h-4 w-4" /></a>
              <a href="/contact/" className="rounded-xl border border-white/[0.12] px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[var(--primary)]">Get in touch</a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-sm overflow-hidden rounded-3xl border border-white/[0.1] bg-[#101720] p-5">
            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[var(--primary)]/10 blur-3xl" />
            <img src="https://raw.githubusercontent.com/IRNCyber/IRNCyber.github.io/main/assets/dp203.png" alt="Rohan Naagar" className="relative mx-auto aspect-square w-56 sm:w-64 rounded-2xl border border-white/[0.1] object-cover" />
            <h2 className="mt-5 text-center text-2xl font-semibold text-white">{DATA.name}</h2>
            <p className="mt-1 text-center text-xs text-zinc-400">Software developer · Cybersecurity student</p>
            <div className="mt-5 grid grid-cols-2 gap-2 text-center">
              <div className="rounded-xl bg-[#0a1018] p-3"><Code2 className="mx-auto h-5 w-5 text-[var(--primary)]" /><p className="mt-2 text-xs text-zinc-300">Software</p></div>
              <div className="rounded-xl bg-[#0a1018] p-3"><ShieldCheck className="mx-auto h-5 w-5 text-[var(--primary)]" /><p className="mt-2 text-xs text-zinc-300">Security</p></div>
            </div>
            <div className="mt-3 flex items-center justify-center gap-2 text-[10px] text-zinc-500"><Sparkles className="h-3.5 w-3.5 text-[var(--primary)]" /> Always learning and building</div>
          </div>
        </div>

        <section className="mt-20">
          <div className="mb-7"><p className="text-xs font-mono uppercase tracking-[.2em] text-[var(--primary)]">02 / Toolkit</p><h2 className="mt-2 text-3xl font-bold text-white">Technologies I work with</h2></div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {DATA.skills.slice(0, 16).map((skill) => <div key={skill.name} className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-[#0e141d] p-4 text-sm text-zinc-200">{skill.icon ? <skill.icon className="h-5 w-5 text-[var(--primary)]" /> : <span className="h-2 w-2 rounded-full bg-[var(--primary)]" />} {skill.name}</div>)}
          </div>
          <p className="mt-3 text-xs text-zinc-500">A snapshot of my current toolkit — skills and experience continue to evolve.</p>
        </section>
        <div className="mt-10 border-t border-white/[0.08]"><CertificationsSection /></div>
        <div className="border-t border-white/[0.08]"><TimelineSection /></div>
      </div>
      <SiteFooter />
    </main>
  );
}
