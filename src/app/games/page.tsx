import type { Metadata } from "next";
import { ArrowDown, Gamepad2, Keyboard, Sparkles, Trophy, Zap } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ArcadeGame } from "@/components/arcade-game";

export const metadata: Metadata = {
  title: "Arcade",
  description: "Play free browser games including Memory Matrix, Reaction Rush, Number Hunt and Neon Tic-Tac-Toe.",
  alternates: { canonical: "/games/" },
};

const highlights = [
  { icon: Gamepad2, title: "4 mini-games", detail: "Memory, reflex, logic and strategy" },
  { icon: Trophy, title: "Personal bests", detail: "Challenge yourself every round" },
  { icon: Zap, title: "Instant play", detail: "No account or downloads required" },
];

export default function GamesPage() {
  return (
    <main id="top" className="relative min-h-screen">
      <SiteHeader />
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-16 lg:px-8">
        <section className="relative overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--card)] px-6 py-9 shadow-sm sm:px-10 sm:py-12">
          <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-fuchsia-500/10 blur-3xl" />
          <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--primary)]/25 bg-[var(--primary)]/10 px-3 py-1.5 text-[11px] font-mono uppercase tracking-[.18em] text-[var(--primary)]"><Gamepad2 className="h-3.5 w-3.5" /> IRNCYBER / ARCADE</p>
              <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl lg:text-6xl">Press play.<br /><span className="text-[var(--primary)]">Reset your focus.</span></h1>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-[var(--muted-foreground)] sm:text-base">A small collection of browser games built for quick breaks and brain training. Pick a challenge, play a round, and see if you can beat your previous result.</p>
              <a href="#arcade-lobby" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition hover:brightness-95">Browse games <ArrowDown className="h-4 w-4" /></a>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:min-w-[290px]">
              {highlights.map(({icon:Icon,title,detail}) => <div key={title} className="rounded-2xl border border-[var(--border)] bg-[var(--muted)] p-4"><Icon className="mb-3 h-5 w-5 text-[var(--primary)]" /><p className="text-sm font-bold text-[var(--foreground)]">{title}</p><p className="mt-1 text-[11px] leading-5 text-[var(--muted-foreground)]">{detail}</p></div>)}
              <div className="col-span-2 flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--muted)] p-4"><Keyboard className="h-5 w-5 text-[var(--primary)]" /><p className="text-xs leading-5 text-[var(--muted-foreground)]"><strong className="text-[var(--foreground)]">Quick sessions.</strong> Games run locally in your browser. No sign-up, no installs.</p></div>
            </div>
          </div>
        </section>
        <section id="arcade-lobby" className="mt-12 scroll-mt-24">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-xs font-mono uppercase tracking-[.18em] text-[var(--primary)]">Choose your mode / 01—04</p><h2 className="mt-2 text-2xl font-bold text-[var(--foreground)] sm:text-3xl">The game lobby</h2></div><span className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--primary)]/20 bg-[var(--primary)]/5 px-3 py-1.5 text-xs text-[var(--primary)]"><Sparkles className="h-3.5 w-3.5" /> Free to play</span></div>
          <ArcadeGame />
        </section>
        <p className="mt-7 text-center text-xs text-[var(--muted-foreground)]">Have an idea for another mini-game? <a href="/contact/" className="font-semibold text-[var(--primary)] hover:underline">Send a suggestion.</a></p>
      </div>
      <SiteFooter />
    </main>
  );
}
