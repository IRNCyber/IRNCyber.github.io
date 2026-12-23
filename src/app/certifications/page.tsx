import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CertificationsSection } from "@/components/sections/certifications-section";
export const metadata: Metadata = { title: "Certifications", description: "Credentials and ongoing learning in cybersecurity, web development, and technology.", alternates: { canonical: "/certifications/" } };
export default function CertificationsPage() { return <div className="site-shell relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8"><SiteHeader /><main className="content-section"><span className="eyebrow">LEARNING / CREDENTIALS</span><h1>Certifications &amp; learning.</h1><p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--muted-foreground)]">A growing record of structured learning across cybersecurity, software, and technology.</p><CertificationsSection /></main><SiteFooter /></div>; }
