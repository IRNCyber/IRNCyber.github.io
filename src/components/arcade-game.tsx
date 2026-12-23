"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Brain, Clock3, Gamepad2, RotateCcw, Sparkles, Trophy, Zap, Hash, Grid3X3, Timer, ArrowLeft, Code2, Network, Type, Shield, Keyboard, Puzzle } from "lucide-react";

type GameId = "memory" | "reaction" | "number" | "tictactoe";
type Tile = { id: number; face: string; matched: boolean };
const faces = ["🚀", "🧠", "⚡", "🎮", "🛰️", "💎", "🛡️", "🌌"];
const games = [
  { id: "memory" as const, name: "Memory Matrix", genre: "Memory", description: "Match eight pairs using as few moves as possible.", icon: Brain, color: "from-cyan-500/25 to-blue-600/10", accent: "text-cyan-300", border: "hover:border-cyan-400/50", number: "01" },
  { id: "reaction" as const, name: "Reaction Rush", genre: "Reflex", description: "Wait for green, then hit the button as fast as you can.", icon: Zap, color: "from-fuchsia-500/25 to-violet-600/10", accent: "text-fuchsia-300", border: "hover:border-fuchsia-400/50", number: "02" },
  { id: "number" as const, name: "Number Hunt", genre: "Logic", description: "Crack the secret number in as few guesses as possible.", icon: Hash, color: "from-amber-500/25 to-orange-600/10", accent: "text-amber-300", border: "hover:border-amber-400/50", number: "03" },
  { id: "tictactoe" as const, name: "Neon Tic-Tac-Toe", genre: "Strategy", description: "Challenge the computer in a classic strategy duel.", icon: Grid3X3, color: "from-emerald-500/25 to-teal-600/10", accent: "text-emerald-300", border: "hover:border-emerald-400/50", number: "04" },
];

function ExtraGames() {
  const reduced = useReducedMotion();
  const [game, setGame] = useState<string | null>(null);
  const [category, setCategory] = useState("All");
  const [guess, setGuess] = useState("");
  const [secret, setSecret] = useState(() => String(Math.floor(1000 + Math.random() * 9000)));
  const [message, setMessage] = useState("");
  const [path, setPath] = useState<number[]>([]);
  const [word, setWord] = useState("");
  const [tiles, setTiles] = useState([1,2,3,4,5,6,7,8,0]);
  const [typed, setTyped] = useState("");
  const extras = [
    { name:"Code Breaker", genre:"Logic", icon:Code2, color:"from-sky-400/20 to-blue-500/5", accent:"text-sky-600 dark:text-sky-300" },
    { name:"Packet Path", genre:"Routing", icon:Network, color:"from-cyan-400/20 to-teal-500/5", accent:"text-teal-600 dark:text-teal-300" },
    { name:"Tech Wordle", genre:"Word", icon:Type, color:"from-violet-400/20 to-indigo-500/5", accent:"text-violet-600 dark:text-violet-300" },
    { name:"Tower Defense", genre:"Defense", icon:Shield, color:"from-rose-400/20 to-orange-500/5", accent:"text-rose-600 dark:text-rose-300" },
    { name:"Typing Sprint", genre:"Speed", icon:Keyboard, color:"from-amber-400/20 to-yellow-500/5", accent:"text-amber-700 dark:text-amber-300" },
    { name:"Sliding Puzzle", genre:"Puzzle", icon:Puzzle, color:"from-emerald-400/20 to-green-500/5", accent:"text-emerald-700 dark:text-emerald-300" },
  ];
  const prompts = ["const secure = true;", "git status --short", "npm run build", "function defend() {}"];
  const codeTry = () => { if (guess.length !== 4) return; const exact = [...guess].filter((c,i)=>secret[i]===c).length; setMessage(guess===secret?"Access granted! Code cracked.":`${exact} digits are in the correct position. Try again.`); setGuess(""); };
  const wordTry = () => setMessage(word.toUpperCase()==="LINUX"?"Correct — LINUX!":"Not quite. Hint: a popular open-source operating system.");
  const moveTile = (i:number) => { const empty=tiles.indexOf(0); if (![empty-1,empty+1,empty-3,empty+3].includes(i)) return; const next=[...tiles]; [next[i],next[empty]]=[next[empty],next[i]]; setTiles(next); };
  const pickPath = (n:number) => { const next=[...path,n]; setPath(next); setMessage(next.length===4?(next.join(",")==="0,1,2,3"?"Packet delivered safely!":"Route blocked. Reset and try the top lane."):"Route through nodes 1 → 2 → 3 → 4."); };
  if (!game) return <section className="mt-10 border-t border-[var(--border)] pt-8"><div className="mb-4 flex items-center justify-between"><div><p className="eyebrow">MORE CHALLENGES</p><p className="mt-1 text-sm text-[var(--muted-foreground)]">Pick a category, then jump into a quick round.</p></div><span className="text-xs text-[var(--muted-foreground)]">06 games · Free</span></div><div className="mb-4 flex flex-wrap gap-2">{["All","Logic","Routing","Word","Defense","Speed","Puzzle"].map(c=><button key={c} onClick={()=>setCategory(c)} aria-pressed={category===c} className={`rounded-full border px-3 py-1.5 text-xs ${category===c?"border-[var(--primary)] bg-[var(--primary)]/10 text-[var(--primary)]":"border-[var(--border)] text-[var(--muted-foreground)]"}`}>{c}</button>)}</div><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{extras.filter(item=>category==="All"||item.genre===category).map((item,i)=>{const Icon=item.icon;return <motion.button key={item.name} type="button" onClick={()=>{setGame(item.name);setMessage("");setPath([]);}} whileHover={reduced?undefined:{y:-4}} whileTap={reduced?undefined:{scale:.98}} initial={reduced?false:{opacity:0,y:10}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.24,delay:i*.035}} className={`group min-h-44 rounded-2xl border border-[var(--border)] bg-gradient-to-br ${item.color} p-5 text-left transition-colors hover:border-[var(--primary)]`}><div className="flex items-start justify-between"><span className={`grid h-11 w-11 place-items-center rounded-xl border border-[var(--border)] bg-[var(--card)] ${item.accent}`}><Icon size={21}/></span><span className="font-mono text-xs text-[var(--muted-foreground)]">{String(i+5).padStart(2,"0")} / 10</span></div><span className={`mt-5 block text-[10px] font-mono uppercase tracking-[.18em] ${item.accent}`}>{item.genre}</span><strong className="mt-1 block text-lg text-[var(--foreground)]">{item.name}</strong><span className={`mt-4 block text-xs font-semibold ${item.accent}`}>Start challenge ↗</span></motion.button>;})}</div></section>;
  return <AnimatePresence mode="wait"><motion.section key={game} initial={reduced?false:{opacity:0,y:12,scale:.99}} animate={{opacity:1,y:0,scale:1}} exit={reduced?undefined:{opacity:0,y:-8}} transition={{duration:.2}} className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm sm:p-7"><div className="flex items-center justify-between"><button onClick={()=>setGame(null)} className="text-sm text-[var(--primary)]">← All games</button><button onClick={()=>{setMessage("");setGuess("");setWord("");setTyped("");setPath([]);setSecret(String(Math.floor(1000+Math.random()*9000)));setTiles([1,2,3,4,5,6,7,8,0]);}} className="inline-flex items-center gap-1 text-xs text-[var(--muted-foreground)]"><RotateCcw size={13}/> Reset</button></div><h3 className="mt-3 text-xl font-bold text-[var(--foreground)]">{game}</h3>
    {game==="Code Breaker"&&<div className="mt-4 flex gap-2"><input aria-label="Four digit code" maxLength={4} value={guess} onChange={e=>setGuess(e.target.value.replace(/\D/g,""))} className="min-w-0 rounded-lg border border-[var(--border)] bg-[var(--muted)] px-3 py-2 text-[var(--foreground)]" placeholder="4 digit code"/><button onClick={codeTry} className="button button-primary">Check</button></div>}
    {game==="Packet Path"&&<div className="mt-4 flex gap-3">{[0,1,2,3].map(n=><button key={n} onClick={()=>pickPath(n)} className="rounded-lg border border-[var(--border)] bg-[var(--muted)] px-4 py-3 text-[var(--foreground)]">Node {n+1}</button>)}<button onClick={()=>{setPath([]);setMessage("");}} className="button button-secondary">Reset</button></div>}
    {game==="Tech Wordle"&&<div className="mt-4 flex gap-2"><input aria-label="Guess the five letter tech word" maxLength={12} value={word} onChange={e=>setWord(e.target.value)} className="min-w-0 rounded-lg border border-[var(--border)] bg-[var(--muted)] px-3 py-2 text-[var(--foreground)]" placeholder="Your guess"/><button onClick={wordTry} className="button button-primary">Guess</button></div>}
    {game==="Tower Defense"&&<div className="mt-4"><p className="text-sm text-[var(--muted-foreground)]">Stop the bot before it reaches the server. Choose a defense:</p><div className="mt-3 flex gap-2">{["Firewall","Rate limit","Isolate host"].map(v=><button key={v} onClick={()=>setMessage(v==="Firewall"?"Bot blocked at the network edge — defense successful!":"The bot got through. Try the firewall.")} className="button button-secondary">{v}</button>)}</div></div>}
    {game==="Typing Sprint"&&<div className="mt-4"><p className="font-mono text-sm text-[var(--primary)]">{prompts[0]}</p><input aria-label="Type the displayed code" value={typed} onChange={e=>{setTyped(e.target.value);if(e.target.value===prompts[0])setMessage("Perfect run — command typed accurately!");}} className="mt-3 w-full rounded-lg border border-[var(--border)] bg-[var(--muted)] px-3 py-2 font-mono text-[var(--foreground)]" placeholder="Type the line above"/></div>}
    {game==="Sliding Puzzle"&&<div className="mt-4 grid w-48 grid-cols-3 gap-1">{tiles.map((v,i)=><button key={i} onClick={()=>moveTile(i)} className="aspect-square rounded border border-[var(--border)] bg-[var(--muted)] text-lg text-[var(--foreground)]">{v||"·"}</button>)}</div>}
    {message&&<motion.p initial={reduced?false:{opacity:0,y:5}} animate={{opacity:1,y:0}} role="status" className="mt-4 rounded-lg bg-[var(--primary)]/10 p-3 text-sm text-[var(--primary)]">{message}</motion.p>}</motion.section></AnimatePresence>;
}

function shuffle<T,>(items: T[]): T[] {
  const next = [...items];
  for (let i = next.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); [next[i], next[j]] = [next[j], next[i]]; }
  return next;
}
function makeDeck(): Tile[] {
  return shuffle(faces.flatMap((face, index) => [{ id: index * 2, face, matched: false }, { id: index * 2 + 1, face, matched: false }]));
}

export function ArcadeGame() {
  const [active, setActive] = useState<GameId | null>(null);
  const [tiles, setTiles] = useState<Tile[]>(makeDeck);
  const [selected, setSelected] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [memoryStatus, setMemoryStatus] = useState<"ready" | "playing" | "won">("ready");
  const [reactionStatus, setReactionStatus] = useState<"idle" | "waiting" | "go" | "done" | "early">("idle");
  const [reactionStart, setReactionStart] = useState(0);
  const [reactionTime, setReactionTime] = useState<number | null>(null);
  const [target, setTarget] = useState(() => Math.floor(Math.random() * 100) + 1);
  const [guess, setGuess] = useState("");
  const [guesses, setGuesses] = useState<number[]>([]);
  const [lastGuess, setLastGuess] = useState<number | null>(null);
  const [board, setBoard] = useState<( "X" | "O" | null)[]>(Array(9).fill(null));
  const [turn, setTurn] = useState<"X" | "O">("X");
  const [tttStatus, setTttStatus] = useState<"playing" | "won" | "draw">("playing");

  const pairs = useMemo(() => tiles.filter((tile) => tile.matched).length / 2, [tiles]);
  const timeLabel = `${Math.floor(seconds / 60).toString().padStart(2, "0")}:${(seconds % 60).toString().padStart(2, "0")}`;

  useEffect(() => {
    if (memoryStatus !== "playing" || active !== "memory") return;
    const timer = window.setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => window.clearInterval(timer);
  }, [memoryStatus, active]);

  useEffect(() => {
    if (selected.length !== 2) return;
    const [first, second] = selected;
    if (tiles[first]?.face === tiles[second]?.face) return;
    const timeout = window.setTimeout(() => setSelected([]), 700);
    return () => window.clearTimeout(timeout);
  }, [selected, tiles]);

  useEffect(() => {
    if (memoryStatus === "playing" && pairs === faces.length) setMemoryStatus("won");
  }, [pairs, memoryStatus]);

  useEffect(() => {
    if (turn !== "O" || tttStatus !== "playing") return;
    const timer = window.setTimeout(() => {
      const empty = board.map((v, i) => v === null ? i : -1).filter((i) => i >= 0);
      if (!empty.length) return;
      const choice = empty[Math.floor(Math.random() * empty.length)];
      const next = [...board]; next[choice] = "O"; setBoard(next); finishTicTacToe(next); setTurn("X");
    }, 450);
    return () => window.clearTimeout(timer);
  }, [turn, board, tttStatus]);

  const finishTicTacToe = (next: ( "X" | "O" | null)[]) => {
    const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    const winner = lines.map(([a,b,c]) => next[a] && next[a] === next[b] && next[a] === next[c] ? next[a] : null).find(Boolean);
    if (winner) setTttStatus("won"); else if (next.every(Boolean)) setTttStatus("draw");
  };

  const startMemory = () => { setTiles(makeDeck()); setSelected([]); setMoves(0); setSeconds(0); setMemoryStatus("playing"); };
  const flip = (index: number) => {
    if (memoryStatus !== "playing" || selected.length === 2 || tiles[index].matched || selected.includes(index)) return;
    const nextSelected = [...selected, index]; setSelected(nextSelected);
    if (nextSelected.length === 2) {
      setMoves((v) => v + 1);
      const [a,b] = nextSelected;
      if (tiles[a].face === tiles[b].face) { setTiles((current) => current.map((tile, i) => i === a || i === b ? { ...tile, matched: true } : tile)); setSelected([]); }
    }
  };

  const startReaction = () => {
    setReactionStatus("waiting"); setReactionTime(null);
    window.setTimeout(() => { setReactionStart(performance.now()); setReactionStatus((s) => s === "waiting" ? "go" : s); }, 1300 + Math.random() * 2600);
  };
  const resetNumber = () => { setTarget(Math.floor(Math.random() * 100) + 1); setGuess(""); setGuesses([]); setLastGuess(null); };
  const submitGuess = (e: FormEvent<HTMLFormElement>) => { e.preventDefault(); const n = Number(guess); if (!Number.isInteger(n) || n < 1 || n > 100 || guesses.includes(n)) return; setGuesses((v) => [...v,n]); setLastGuess(n); setGuess(""); };
  const resetTtt = () => { setBoard(Array(9).fill(null)); setTurn("X"); setTttStatus("playing"); };
  const playCell = (i: number) => { if (board[i] || turn !== "X" || tttStatus !== "playing") return; const next=[...board]; next[i]="X"; setBoard(next); finishTicTacToe(next); setTurn("O"); };
  const back = () => { setActive(null); setReactionStatus("idle"); };

  if (!active) return (
    <section className="space-y-5">
      <div className="flex items-center justify-between gap-3"><div><p className="text-xs font-mono uppercase tracking-[.18em] text-[var(--primary)]">SELECT YOUR CHALLENGE</p><h2 className="mt-2 text-2xl font-bold text-[var(--foreground)] sm:text-3xl">The arcade lineup</h2></div><span className="rounded-full border border-[var(--primary)]/30 bg-[var(--primary)]/10 px-3 py-1.5 text-xs text-[var(--primary)]">04 games · Free</span></div>
      <div className="grid gap-4 sm:grid-cols-2">
        {games.map((game) => { const Icon = game.icon; return <button key={game.id} type="button" onClick={() => setActive(game.id)} className={`group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-gradient-to-br ${game.color} p-5 text-left transition duration-300 hover:-translate-y-1 ${game.border}`}>
          <div className="flex items-start justify-between"><span className={`grid h-12 w-12 place-items-center rounded-xl border border-[var(--border)] bg-[var(--muted)] ${game.accent}`}><Icon className="h-6 w-6"/></span><span className="font-mono text-xs text-[var(--muted-foreground)]">{game.number} / 04</span></div>
          <p className={`mt-5 text-[10px] font-mono uppercase tracking-[.2em] ${game.accent}`}>{game.genre}</p><h3 className="mt-1 text-xl font-bold text-[var(--foreground)]">{game.name}</h3><p className="mt-2 max-w-sm text-sm leading-6 text-[var(--muted-foreground)]">{game.description}</p>
          <span className={`mt-5 inline-flex items-center gap-2 text-xs font-semibold ${game.accent}`}>Play game <span aria-hidden="true">↗</span></span>
        </button>; })}
      </div>
      <ExtraGames />
      <p className="text-center text-[11px] text-[var(--muted-foreground)]">No account. No downloads. Your next high score is one click away.</p>
    </section>
  );

  return (
    <section className="overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)] shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-gradient-to-r from-[var(--primary)]/15 via-violet-500/10 to-fuchsia-500/10 px-5 py-5 sm:px-7">
        <div className="flex items-center gap-3"><button type="button" onClick={back} className="grid h-9 w-9 place-items-center rounded-lg border border-[var(--border)] bg-[var(--muted)] text-[var(--foreground)] hover:border-[var(--primary)]" aria-label="Back to games"><ArrowLeft className="h-4 w-4"/></button><div><p className="text-[10px] font-mono uppercase tracking-[.18em] text-[var(--primary)]">IRNCYBER ARCADE</p><h2 className="text-xl font-bold text-[var(--foreground)]">{games.find(g=>g.id===active)?.name}</h2></div></div>
        <span className="rounded-full border border-[var(--border)] bg-[var(--muted)] px-3 py-1.5 text-[10px] uppercase tracking-wider text-[var(--muted-foreground)]">Browser game · {games.find(g=>g.id===active)?.genre}</span>
      </div>

      {active === "memory" && <div className="grid gap-6 p-4 sm:grid-cols-[minmax(0,1fr)_210px] sm:p-7">
        <div><div className="mb-4 grid grid-cols-3 gap-2">{[{label:"Moves",value:moves,Icon:Gamepad2},{label:"Time",value:timeLabel,Icon:Clock3},{label:"Pairs",value:`${pairs}/8`,Icon:Trophy}].map(({label,value,Icon})=><div key={label} className="rounded-xl border border-[var(--border)] bg-[var(--muted)] p-3"><div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[var(--muted-foreground)]"><Icon className="h-3.5 w-3.5"/>{label}</div><p className="mt-1 text-2xl font-semibold tabular-nums text-[var(--foreground)]">{value}</p></div>)}</div>
          <div className="grid grid-cols-4 gap-2.5 sm:gap-3" aria-label="Memory game board">{tiles.map((tile,index)=>{const revealed=tile.matched||selected.includes(index)||memoryStatus==="ready";return <button key={tile.id} type="button" onClick={()=>flip(index)} disabled={memoryStatus!=="playing"||tile.matched||selected.includes(index)||selected.length===2} aria-label={revealed?`Tile ${index+1}: ${tile.face}`:`Reveal tile ${index+1}`} className={`aspect-square rounded-xl border text-2xl transition-all sm:rounded-2xl sm:text-3xl ${tile.matched?"border-cyan-400/60 bg-cyan-400/15 text-[var(--foreground)]":revealed?"border-white/15 bg-slate-700/70 text-[var(--foreground)]":"border-[var(--border)] bg-gradient-to-br from-indigo-500/20 to-cyan-500/10 text-cyan-300 hover:-translate-y-0.5 hover:border-cyan-300/60"}`}>{revealed?tile.face:"✳"}</button>;})}</div>
        </div>
        <aside className="flex flex-col gap-3"><div className="rounded-2xl border border-[var(--border)] bg-[var(--muted)] p-4"><p className="text-[10px] font-mono uppercase tracking-wider text-[var(--muted-foreground)]">Mission status</p><p className="mt-2 text-sm font-semibold text-[var(--foreground)]">{memoryStatus==="won"?"Matrix cleared!":memoryStatus==="playing"?"System online":"Ready when you are"}</p><p className="mt-1 text-xs leading-5 text-[var(--muted-foreground)]">{memoryStatus==="won"?`Completed in ${moves} moves and ${timeLabel}.`:"Match every pair to complete the challenge."}</p><button type="button" onClick={startMemory} className="mt-4 w-full rounded-xl bg-cyan-400 px-4 py-3 text-xs font-bold text-slate-950 hover:brightness-110">{memoryStatus==="ready"?"Start game":memoryStatus==="won"?"Play again":"Restart"}</button></div><div className="rounded-2xl border border-[var(--border)] bg-[var(--muted)] p-4"><p className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-wider text-[var(--muted-foreground)]"><Trophy className="h-3.5 w-3.5 text-amber-300"/>Pairs matched</p><p className="mt-2 text-3xl font-semibold text-[var(--foreground)]">{pairs}<span className="text-base text-zinc-500"> / 8</span></p></div></aside>
        {memoryStatus==="won"&&<p className="sm:col-span-2 rounded-xl bg-cyan-400/10 p-3 text-center text-sm font-semibold text-cyan-300">Achievement unlocked · Memory Master</p>}
      </div>}

      {active === "reaction" && <div className="p-5 text-center sm:p-10"><p className="text-sm text-[var(--muted-foreground)]">Test your reflexes. Wait for the panel to turn green.</p><button type="button" onClick={()=>{if(reactionStatus==="go"){setReactionTime(Math.round(performance.now()-reactionStart));setReactionStatus("done");}else if(reactionStatus==="waiting"){setReactionStatus("early");}}} className={`mt-6 flex min-h-64 w-full flex-col items-center justify-center rounded-2xl border text-[var(--foreground)] transition-colors ${reactionStatus==="go"?"border-emerald-300 bg-emerald-500 text-emerald-950":reactionStatus==="waiting"?"border-amber-300 bg-amber-500 text-amber-950":reactionStatus==="early"?"border-rose-400 bg-rose-500/20":"border-[var(--border)] bg-gradient-to-br from-fuchsia-500/20 to-violet-600/20"}`}><Zap className="mb-3 h-10 w-10"/><span className="text-2xl font-bold">{reactionStatus==="go"?"CLICK NOW!":reactionStatus==="waiting"?"Wait for green…":reactionStatus==="early"?"Too early!":reactionStatus==="done"?`${reactionTime} ms`:"Ready?"}</span><span className="mt-2 text-xs opacity-80">{reactionStatus==="go"?"Tap as fast as possible":reactionStatus==="waiting"?"Don't click yet":reactionStatus==="early"?"Restart and wait for the signal":reactionStatus==="done"?"Your reaction time":"Press start below"}</span></button><button type="button" onClick={startReaction} className="mt-5 rounded-xl bg-fuchsia-400 px-6 py-3 text-sm font-bold text-slate-950 hover:brightness-110"><Timer className="mr-2 inline h-4 w-4"/>Start test</button></div>}

      {active === "number" && <div className="mx-auto max-w-xl p-5 text-center sm:p-10"><div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-amber-400/30 to-orange-500/10 text-amber-300"><Hash className="h-8 w-8"/></div><h3 className="mt-4 text-2xl font-bold text-[var(--foreground)]">Guess the secret number</h3><p className="mt-2 text-sm text-[var(--muted-foreground)]">I picked a number from 1 to 100. Can you find it?</p><form onSubmit={submitGuess} className="mt-6 flex gap-2"><input type="number" min="1" max="100" value={guess} onChange={e=>setGuess(e.target.value)} placeholder="Your guess" disabled={guesses.includes(target)} className="min-w-0 flex-1 rounded-xl border border-[var(--border)] bg-white/5 px-4 py-3 text-[var(--foreground)] outline-none focus:border-amber-400"/><button className="rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-slate-950 disabled:opacity-40" disabled={!guess||guesses.includes(target)}>Guess</button></form><div className="mt-5 min-h-12 rounded-xl border border-[var(--border)] bg-[var(--muted)] p-3 text-sm text-[var(--muted-foreground)]">{guesses.includes(target)?"🎉 Correct! You found it!":lastGuess!==null?lastGuess>target?"Too high — go lower.":"Too low — go higher.":"Your hints will appear here."}</div><p className="mt-3 text-xs text-zinc-500">Attempts: {guesses.length}</p><div className="mt-4 flex flex-wrap justify-center gap-2">{guesses.map(n=><span key={n} className={`rounded-lg px-3 py-1.5 text-xs ${n===target?"bg-emerald-400/15 text-emerald-300":"bg-white/5 text-[var(--muted-foreground)]"}`}>{n}</span>)}</div><button type="button" onClick={resetNumber} className="mt-6 rounded-xl border border-amber-400/40 px-5 py-2.5 text-xs font-semibold text-amber-300 hover:bg-amber-400/10"><RotateCcw className="mr-2 inline h-3.5 w-3.5"/>New number</button></div>}

      {active === "tictactoe" && <div className="mx-auto max-w-md p-5 text-center sm:p-9"><p className="text-sm text-[var(--muted-foreground)]">You are <strong className="text-cyan-300">X</strong>. The computer is <strong className="text-fuchsia-300">O</strong>.</p><div className="mt-5 grid grid-cols-3 gap-2">{board.map((cell,i)=><button key={i} type="button" onClick={()=>playCell(i)} disabled={!!cell||turn!=="X"||tttStatus!=="playing"} className="aspect-square rounded-xl border border-[var(--border)] bg-gradient-to-br from-violet-500/15 to-cyan-500/10 text-4xl font-bold text-[var(--foreground)] transition hover:border-[var(--primary)] disabled:cursor-default">{cell==="X"?<span className="text-cyan-300">X</span>:cell==="O"?<span className="text-fuchsia-300">O</span>:""}</button>)}</div><p className="mt-4 text-sm font-semibold text-[var(--foreground)]">{tttStatus==="won"?(turn==="O"?"You win!":"Computer wins!"):tttStatus==="draw"?"It's a draw!":turn==="X"?"Your turn":"Computer thinking…"}</p><button type="button" onClick={resetTtt} className="mt-5 rounded-xl bg-violet-400 px-5 py-2.5 text-xs font-bold text-slate-950"><RotateCcw className="mr-2 inline h-3.5 w-3.5"/>Play again</button></div>}
    </section>
  );
}
