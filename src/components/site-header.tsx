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
    <header className="relative z-40 border-b border-[var(--border)] bg-[var(--card)]/90 backdrop-blur-xl">
      <div className="mx-auto flex min-h-[72px] max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex shrink-0 items-center gap-2.5 text-sm font-bold tracking-tight text-[var(--foreground)]" aria-label="IRNCyber home">
          <WebIcon className="h-7 w-7 transition-transform group-hover:scale-105" />
          <span className="text-base">IRNCyber<span className="text-[var(--primary)]">.</span></span>
        </Link>
        <div className="flex items-center gap-3">
          <ThemeCustomizer />
          <Link href="/Resume.pdf" target="_blank" className="hidden items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--muted)] px-3 py-2 text-xs font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--primary)] sm:inline-flex">
            Resume <ArrowUpRight className="h-3.5 w-3.5 text-[var(--primary)]" />
          </Link>
        </div>
      </div>
      <nav className="bottom-menu" aria-label="Main navigation">
        <div className="bottom-menu-ribbon">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="bottom-menu-link">
            {link.label}
          </Link>
        ))}
        </div>
      </nav>
    </header>
  );
}
