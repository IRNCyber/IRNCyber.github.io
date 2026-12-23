import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { DATA } from "@/data/resume";

export const metadata: Metadata = { title: "Services", description: "Web design and development services by Rohan Naagar.", alternates: { canonical: "/services/" } };
const offers = [
  ["Website design & development", "Responsive business and portfolio websites, from page structure through implementation."],
  ["Frontend development", "React and TypeScript interfaces with reusable components, clear interactions, and responsive layouts."],
  ["Website improvements", "Targeted updates to existing websites, including accessibility, visual consistency, and mobile usability."],
];
export default function ServicesPage() { return <div className="site-shell relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8"><SiteHeader /><main className="content-section"><span className="eyebrow">SERVICES / WEB</span><h1>Practical web work, built with care.</h1><p className="mt-5 max-w-2xl text-sm leading-7 text-[var(--muted-foreground)]">I work with individuals and small teams to design and build useful, responsive web experiences. Scope and pricing are based on the project requirements.</p><div className="mt-10 grid gap-4 md:grid-cols-3">{offers.map(([title, text], i) => <article key={title} className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6"><span className="eyebrow">0{i+1}</span><h2 className="mt-4 text-lg font-semibold text-[var(--foreground)]">{title}</h2><p className="mt-3 text-sm leading-6 text-[var(--muted-foreground)]">{text}</p></article>)}</div><a href="/contact/" className="button button-primary mt-8">Discuss a project</a></main><SiteFooter /></div>; }
