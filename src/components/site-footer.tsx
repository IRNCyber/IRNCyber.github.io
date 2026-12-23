import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-white/[0.08] py-8 text-xs text-zinc-500">
      <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-6 lg:px-8">
        <p><span className="font-semibold text-zinc-300">IRNCyber<span className="text-[var(--primary)]">.</span></span> — Built with care in Gurugram, India.</p>
        <div className="flex items-center gap-4">
          <Link href="/" className="transition-colors hover:text-[var(--primary)]">Home</Link>
          <Link href="/games/" className="transition-colors hover:text-[var(--primary)]">Play a game</Link>
          <Link href="/contact/" className="transition-colors hover:text-[var(--primary)]">Contact</Link>
          <a href="#top" className="transition-colors hover:text-[var(--primary)]">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
