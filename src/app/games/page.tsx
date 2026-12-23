import type { Metadata } from "next";
import { Gamepad2 } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { AmbientBackground, ScrollProgress } from "@/components/portfolio-interactions";
import { ArcadeGame } from "@/components/arcade-game";

export const metadata: Metadata = {
  title: "Arcade",
  description: "Play free browser games including Memory Matrix, Reaction Rush, Number Hunt and Neon Tic-Tac-Toe.",
  alternates: { canonical: "/games/" },
};

export default function GamesPage() {
  return (
    <>
      <ScrollProgress />
      <AmbientBackground />
      <div id="top" className="site-shell relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <SiteHeader />
        <main className="py-6">
          <section className="content-section section-wrap" id="arcade">
            <div className="section-heading">
              <div>
                <span className="eyebrow"><Gamepad2 className="mr-1 inline h-3.5 w-3.5" /> IRNCYBER / ARCADE</span>
                <h1>Play. Experiment. Have fun.</h1>
              </div>
              <p>Four lightweight browser games for quick breaks and brain training. Choose a challenge, play a round and try to beat your best result.</p>
            </div>
            <ArcadeGame />
          </section>
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
