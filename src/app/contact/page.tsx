import type { Metadata } from "next";
import { Mail, MessageCircle } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ContactSection } from "@/components/sections/contact-section";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Rohan Naagar about software development, web projects, and collaboration.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <main id="top" className="site-shell relative min-h-screen">
      <SiteHeader />
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <p className="mb-4 flex items-center gap-2 text-xs font-mono uppercase tracking-[.2em] text-[var(--primary)]"><MessageCircle className="h-4 w-4" /> 04 / Let's connect</p>
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">Have something<br /><span className="text-[var(--primary)]">interesting in mind?</span></h1>
        <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-400">For project enquiries, collaboration, or a conversation about technology, send a message using the form below.</p>
        <div className="mt-10"><ContactSection /></div>
        <p className="mt-5 flex items-center justify-center gap-2 text-xs text-zinc-500"><Mail className="h-3.5 w-3.5" /> Prefer email? <a className="text-[var(--primary)] hover:underline" href="mailto:rohannaagar666@gmail.com">rohannaagar666@gmail.com</a></p>
      </div>
      <SiteFooter />
    </main>
  );
}
