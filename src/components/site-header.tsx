import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { WebIcon } from "@/components/web-icon";
import { ThemeCustomizer } from "@/components/theme-customizer";

const links = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/projects/", label: "Projects" },
  { href: "/games/", label: "Arcade" },
  { href: "/blog/", label: "Blog" },
  { href: "/contact/", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--card)]/90 backdrop-blur-xl">
      <div className="mx-auto flex min-h-[72px] max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex shrink-0 items-center gap-2.5 text-sm font-bold tracking-tight text-[var(--foreground)]" aria-label="IRNCyber home">
          <WebIcon className="h-7 w-7 transition-transform group-hover:scale-105" />
          <span className="text-base">IRNCyber<span className="text-[var(--primary)]">.</span></span>
        </Link>
        <nav className="hidden items-center gap-5 md:flex" aria-label="Main navigation">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-xs font-medium text-[var(--muted-foreground)] transition-colors hover:text-[var(--primary)]">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <ThemeCustomizer />
          <Link href="/Resume.pdf" target="_blank" className="hidden items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--muted)] px-3 py-2 text-xs font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--primary)] sm:inline-flex">
            Resume <ArrowUpRight className="h-3.5 w-3.5 text-[var(--primary)]" />
          </Link>
        </div>
      </div>
      <nav className="flex gap-2 overflow-x-auto border-t border-[var(--border)] px-4 py-2.5 md:hidden" aria-label="Mobile navigation">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="shrink-0 rounded-full border border-[var(--border)] px-3 py-1.5 text-xs text-[var(--muted-foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]">
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
