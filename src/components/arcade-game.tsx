"use client";

import { useEffect, useMemo, useState } from "react";
import { Brain, Clock3, Gamepad2, RotateCcw, Sparkles, Trophy } from "lucide-react";

type Tile = { id: number; face: string; matched: boolean };
const faces = ["🚀", "🧠", "⚡", "🎮", "🛰️", "💎", "🛡️", "🌌"];

function makeDeck(): Tile[] {
  return faces.flatMap((face, index) => [
    { id: index * 2, face, matched: false },
    { id: index * 2 + 1, face, matched: false },
  ]);
}

function shuffle<T,>(items: T[]): T[] {
  const next = [...items];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}

export function ArcadeGame() {
  const [tiles, setTiles] = useState<Tile[]>(makeDeck);
  const [selected, setSelected] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [status, setStatus] = useState<"ready" | "playing" | "won">("ready");
  const [best, setBest] = useState<number | null>(null);

  const pairs = useMemo(() => tiles.filter((tile) => tile.matched).length / 2, [tiles]);

  useEffect(() => {
    if (status !== "playing") return;
    const timer = window.setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => window.clearInterval(timer);
  }, [status]);

  useEffect(() => {
    if (selected.length !== 2) return;
    const [first, second] = selected;
    if (tiles[first]?.face === tiles[second]?.face) return;
    const timeout = window.setTimeout(() => setSelected([]), 700);
    return () => window.clearTimeout(timeout);
  }, [selected, tiles]);

  useEffect(() => {
    if (status === "playing" && pairs === faces.length) {
      setStatus("won");
      setBest((current) => current === null ? moves : Math.min(current, moves));
    }
  }, [moves, pairs, status]);

  const start = () => {
    setTiles(shuffle(makeDeck()));
    setSelected([]);
    setMoves(0);
    setSeconds(0);
    setStatus("playing");
  };

  const flip = (index: number) => {
    if (status !== "playing" || selected.length === 2 || tiles[index].matched || selected.includes(index)) return;
    const nextSelected = [...selected, index];
    setSelected(nextSelected);
    if (nextSelected.length === 2) {
      setMoves((value) => value + 1);
      const [first, second] = nextSelected;
      if (tiles[first].face === tiles[second].face) {
        setTiles((current) => current.map((tile, tileIndex) =>
          tileIndex === first || tileIndex === second ? { ...tile, matched: true } : tile
        ));
        setSelected([]);
      }
    }
  };

  const timeLabel = `${Math.floor(seconds / 60).toString().padStart(2, "0")}:${(seconds % 60).toString().padStart(2, "0")}`;

  return (
    <section className="overflow-hidden rounded-3xl border border-white/[0.1] bg-[#0c121b] shadow-[0_30px_100px_-45px_rgba(0,0,0,.9)]">
      <div className="relative border-b border-white/[0.08] bg-[radial-gradient(ellipse_at_top_right,rgba(25,211,181,.16),transparent_55%)] px-5 py-7 sm:px-8 sm:py-9">
        <div className="absolute right-6 top-6 hidden h-20 w-20 items-center justify-center rounded-3xl border border-[var(--primary)]/20 bg-[var(--primary)]/5 text-[var(--primary)] sm:flex">
          <Brain className="h-10 w-10" />
        </div>
        <div className="mb-3 flex items-center gap-2 text-[10px] font-mono uppercase tracking-[.2em] text-[var(--primary)]">
          <Sparkles className="h-4 w-4" /> IRNCYBER ARCADE / 001
        </div>
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Memory Matrix</h2>
        <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-400">Find all eight matching pairs. Flip two tiles per move, remember what you see, and finish in as few moves as possible.</p>
      </div>

      <div className="grid gap-6 p-4 sm:grid-cols-[minmax(0,1fr)_220px] sm:p-7">
        <div>
          <div className="mb-4 grid grid-cols-3 gap-2">
            <div className="rounded-xl border border-white/[0.08] bg-[#111a25] p-3">
              <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-zinc-500"><Gamepad2 className="h-3.5 w-3.5" /> Moves</div>
              <p className="mt-1 text-2xl font-semibold tabular-nums text-white">{moves}</p>
            </div>
            <div className="rounded-xl border border-white/[0.08] bg-[#111a25] p-3">
              <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-zinc-500"><Clock3 className="h-3.5 w-3.5" /> Time</div>
              <p className="mt-1 text-2xl font-semibold tabular-nums text-white">{timeLabel}</p>
            </div>
            <div className="rounded-xl border border-white/[0.08] bg-[#111a25] p-3">
              <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-zinc-500"><Trophy className="h-3.5 w-3.5" /> Pairs</div>
              <p className="mt-1 text-2xl font-semibold tabular-nums text-white">{pairs}<span className="text-sm text-zinc-500">/8</span></p>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2.5 sm:gap-3" aria-label="Memory game board">
            {tiles.map((tile, index) => {
              const revealed = tile.matched || selected.includes(index) || status === "ready";
              return (
                <button
                  key={tile.id}
                  type="button"
                  onClick={() => flip(index)}
                  disabled={status !== "playing" || tile.matched || selected.includes(index) || selected.length === 2}
                  aria-label={revealed ? `Tile ${index + 1}: ${tile.face}` : `Reveal tile ${index + 1}`}
                  className={`group aspect-square rounded-xl border text-2xl transition-all duration-200 sm:rounded-2xl sm:text-3xl ${tile.matched ? "border-[var(--primary)]/60 bg-[var(--primary)]/15 text-white shadow-[0_0_24px_rgba(25,211,181,.12)]" : revealed ? "border-white/[0.12] bg-[#172433] text-white" : "border-white/[0.08] bg-[#111a25] text-transparent hover:-translate-y-0.5 hover:border-[var(--primary)]/50 hover:bg-[#162334]"}`}
                >
                  {revealed ? tile.face : <span className="text-lg text-[var(--primary)]/70 transition-transform group-hover:scale-125">✳</span>}
                </button>
              );
            })}
          </div>
        </div>

        <aside className="flex flex-col gap-3">
          <div className="rounded-2xl border border-white/[0.08] bg-[#111a25] p-4">
            <div className="text-[10px] font-mono uppercase tracking-[.18em] text-zinc-500">Mission status</div>
            <p className="mt-2 text-sm font-semibold text-white">{status === "won" ? "Matrix cleared!" : status === "playing" ? "System online" : "Ready when you are"}</p>
            <p className="mt-1 text-xs leading-5 text-zinc-400">{status === "won" ? `Completed in ${moves} moves and ${timeLabel}.` : status === "playing" ? "Match every pair to complete the challenge." : "Press start to shuffle the board and begin."}</p>
            <button type="button" onClick={start} className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-3 text-xs font-bold text-[#041310] transition-transform hover:-translate-y-0.5 hover:brightness-110">
              {status === "ready" ? <Gamepad2 className="h-4 w-4" /> : <RotateCcw className="h-4 w-4" />}
              {status === "ready" ? "Start game" : status === "won" ? "Play again" : "Restart"}
            </button>
          </div>
          <div className="rounded-2xl border border-white/[0.08] bg-[#111a25] p-4">
            <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[.18em] text-zinc-500"><Trophy className="h-3.5 w-3.5 text-[var(--primary)]" /> Personal best</div>
            <p className="mt-2 text-3xl font-semibold tabular-nums text-white">{best ?? "—"}</p>
            <p className="mt-1 text-xs text-zinc-500">Fewest moves this session</p>
          </div>
          <p className="px-1 text-[11px] leading-5 text-zinc-500">Tip: Look for patterns and remember the location of each symbol. The board reshuffles every time you restart.</p>
        </aside>
      </div>
      {status === "won" && <div className="border-t border-[var(--primary)]/20 bg-[var(--primary)]/10 px-5 py-3 text-center text-sm font-semibold text-[var(--primary)]">Achievement unlocked · Memory Master</div>}
    </section>
  );
}
