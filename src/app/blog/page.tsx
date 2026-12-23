import type { Metadata } from "next";
import Link from "next/link";
import { allPosts } from "content-collections";
import { ArrowUpRight, BookOpen, ExternalLink, Rss, PenLine } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { AmbientBackground, ScrollProgress } from "@/components/portfolio-interactions";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Blog & Writing",
  description: "Articles and notes by Rohan Naagar on cybersecurity, software development, AI and technology.",
  alternates: { canonical: "/blog/" },
  openGraph: {
    title: "Blog & Writing | Rohan Naagar",
    description: "Articles and notes on cybersecurity, software development, AI and technology.",
    url: "https://rohannaagar.me/blog/",
    type: "website",
  },
};

const platforms = [
  {
    name: "IRN Cyber Blog",
    description: "Cybersecurity, digital safety, security research and technical perspectives.",
    href: "https://irncyber.blogspot.com/",
    label: "Read IRN Cyber Blog",
    mark: "IRN",
    tone: "border-[var(--primary)]/30 bg-[var(--primary)]/10",
  },
  {
    name: "IRN Dev Blog",
    description: "Software development, programming, projects and developer-focused notes.",
    href: "https://irndev.blogspot.com/",
    label: "Read IRN Dev Blog",
    mark: "DEV",
    tone: "border-sky-400/30 bg-sky-500/10",
  },
  {
    name: "Dev.to",
    description: "Follow my technical articles, developer notes and learning journey on DEV Community.",
    href: "https://dev.to/IRNCyber",
    label: "Read on Dev.to",
    mark: "DEV",
    tone: "border-slate-400/30 bg-slate-500/10",
  },
  {
    name: "Personal blog",
    description: "Read original articles published directly on this website.",
    href: "/blog/",
    label: "Explore articles",
    mark: "RN",
    tone: "border-[var(--primary)]/30 bg-[var(--primary)]/10",
  },
];

const sortedPosts = [...allPosts].sort(
  (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt)
);

export default function BlogPage() {
  return (
    <>
      <ScrollProgress />
      <AmbientBackground />
      <div id="top" className="site-shell relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <SiteHeader />
        <main className="py-6">
          <section className="content-section section-wrap">
            <div className="section-heading">
              <div>
                <span className="eyebrow"><BookOpen className="mr-1 inline h-3.5 w-3.5" /> NOTES / ARTICLES / IDEAS</span>
                <h1>Writing, research &amp; things I learn.</h1>
              </div>
              <p>A collection of ideas, technical notes and lessons from building with technology. Explore writing on this site or follow my work across publishing platforms.</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {platforms.map((platform) => (
                <a key={platform.name} href={platform.href} target={platform.href.startsWith("http") ? "_blank" : undefined} rel={platform.href.startsWith("http") ? "noopener noreferrer" : undefined} className="group flex min-h-40 items-start gap-4 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 transition hover:-translate-y-0.5 hover:border-[var(--primary)]">
                  <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl border text-sm font-bold ${platform.tone}`}>{platform.mark}</span>
                  <span className="min-w-0 flex-1">
                    <strong className="flex items-center gap-2 text-base text-[var(--foreground)]">{platform.name}<ExternalLink className="h-3.5 w-3.5 text-[var(--primary)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></strong>
                    <span className="mt-2 block text-sm leading-6 text-[var(--muted-foreground)]">{platform.description}</span>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[var(--primary)]">{platform.label} <ArrowUpRight className="h-3.5 w-3.5" /></span>
                  </span>
                </a>
              ))}
            </div>
          </section>

          <section className="content-section section-wrap border-t border-[var(--border)]" id="latest-articles">
            <div className="section-heading">
              <div><span className="eyebrow"><PenLine className="mr-1 inline h-3.5 w-3.5" /> FROM MY DESK</span><h2>Latest articles</h2></div>
              <p>Articles published on this website. New posts added to the content collection appear here automatically.</p>
            </div>
            {sortedPosts.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2">
                {sortedPosts.map((post) => {
                  const slug = post._meta.path.replace(/\.mdx$/, "");
                  return (
                    <article key={slug} className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 transition hover:border-[var(--primary)]">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--muted-foreground)]"><time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time><span aria-hidden="true">·</span><span>{post.readingTime}</span></div>
                      <h3 className="mt-3 text-lg font-semibold leading-snug text-[var(--foreground)]"><Link href={`/blog/${slug}/`} className="hover:text-[var(--primary)]">{post.title}</Link></h3>
                      <p className="mt-2 text-sm leading-6 text-[var(--muted-foreground)]">{post.summary}</p>
                      {post.tags.length > 0 && <div className="mt-4 flex flex-wrap gap-2">{post.tags.slice(0, 4).map((tag) => <span key={tag} className="rounded-full border border-[var(--border)] px-2.5 py-1 text-[10px] text-[var(--muted-foreground)]">{tag}</span>)}</div>}
                      <Link href={`/blog/${slug}/`} className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[var(--primary)]">Read article <ArrowUpRight className="h-3.5 w-3.5" /></Link>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-[var(--border)] bg-[var(--card)] px-6 py-10 text-center">
                <BookOpen className="mx-auto h-8 w-8 text-[var(--primary)]" />
                <h3 className="mt-3 text-lg font-semibold text-[var(--foreground)]">More articles are on the way.</h3>
                <p className="mt-2 text-sm text-[var(--muted-foreground)]">In the meantime, explore my external blogs and developer articles above.</p>
              </div>
            )}
          </section>

          <section className="content-section section-wrap border-t border-[var(--border)]">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div><span className="eyebrow">STAY IN THE LOOP</span><h2 className="mt-2 text-xl font-semibold text-[var(--foreground)]">Subscribe to the site feed</h2><p className="mt-1 text-sm text-[var(--muted-foreground)]">Use the RSS feed to follow new posts in your preferred reader.</p></div>
              <a href="/rss.xml" className="button button-secondary inline-flex items-center gap-2"><Rss className="h-4 w-4" /> RSS feed <ArrowUpRight className="h-3.5 w-3.5" /></a>
            </div>
          </section>
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
