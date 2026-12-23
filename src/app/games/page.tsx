import type { Metadata } from "next";
import { Gamepad2, Zap } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ArcadeGame } from "@/components/arcade-game";

export const metadata: Metadata = {
  title: "Arcade",
  description: "Play free browser games including Memory Matrix, Reaction Rush, Number Hunt and Neon Tic-Tac-Toe.",
  alternates: { canonical: "/games/" },
};

export default function GamesPage() {
  return (
    <main id="top" className="relative min-h-screen">
      <SiteHeader />
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <p className="mb-4 flex items-center gap-2 text-xs font-mono uppercase tracking-[.2em] text-[var(--primary)]"><Gamepad2 className="h-4 w-4" /> 03 / IRNCYBER ARCADE</p>
        <div className="mb-9 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div><h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">Take a break.<br /><span className="text-[var(--primary)]">Challenge your brain.</span></h1><p className="mt-4 max-w-xl text-sm leading-7 text-zinc-400">Four colourful mini-games for memory, reflexes, logic and strategy. No account, no downloads — just press play.</p></div>
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-[var(--primary)]/20 bg-[var(--primary)]/5 px-4 py-2 text-xs text-[var(--primary)]"><Zap className="h-4 w-4" /> Free to play · Runs in your browser</div>
        </div>
        <ArcadeGame />
        <p className="mt-5 text-center text-[10px] text-zinc-600">More arcade experiments are on the roadmap. Have an idea? <a href="/contact/" className="text-[var(--primary)] hover:underline">Send a suggestion.</a></p>
      </div>
      <SiteFooter />
    </main>
  );
}
