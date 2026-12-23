"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Grip, ArrowUp, Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Home" }, { href: "/about/", label: "About" },
  { href: "/projects/", label: "Projects" }, { href: "/games/", label: "Arcade" },
  { href: "/services/", label: "Services" }, { href: "/certifications/", label: "Credentials" },
  { href: "/security-lab/", label: "Lab" }, { href: "/blog/", label: "Blog" }, { href: "/contact/", label: "Contact" },
];

export function BottomMenu() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [open, setOpen] = useState(true);
  const drag = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);
  useEffect(() => {
    try { const saved = localStorage.getItem("irncyber-menu-position"); if (saved) setOffset(JSON.parse(saved)); } catch { /* Ignore invalid saved positions. */ }
  }, []);
  function onPointerDown(event: React.PointerEvent<HTMLButtonElement>) {
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { x: event.clientX, y: event.clientY, ox: offset.x, oy: offset.y };
  }
  function onPointerMove(event: React.PointerEvent<HTMLButtonElement>) {
    if (!drag.current) return;
    const next = { x: drag.current.ox + event.clientX - drag.current.x, y: drag.current.oy + event.clientY - drag.current.y };
    setOffset(next);
  }
  function onPointerUp() {
    drag.current = null;
    try { localStorage.setItem("irncyber-menu-position", JSON.stringify(offset)); } catch { /* Ignore unavailable storage. */ }
  }
  return <nav className="bottom-menu" aria-label="Main navigation" style={{ "--menu-x": `${offset.x}px`, "--menu-y": `${offset.y}px` } as React.CSSProperties}>
    <div className="bottom-menu-ribbon">
      <button className="bottom-menu-grip" type="button" aria-label="Move navigation menu" title="Drag to move menu" onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}><Grip size={14} /></button>
      <button type="button" className="bottom-menu-mobile-toggle" aria-expanded={open} onClick={()=>setOpen(v=>!v)}>{open?<X size={17}/>:<Menu size={17}/>}<span>{open?"Close":"Menu"}</span></button>
      <div className={`bottom-menu-links${open?" is-open":" is-collapsed"}`}>{links.map((link) => <Link key={link.href} href={link.href} onClick={()=>setOpen(false)} className="bottom-menu-link">{link.label}</Link>)}</div>
    </div>
    <a href="#top" aria-label="Back to top" title="Back to top" className="back-to-top"><ArrowUp size={17}/></a>
  </nav>;
}
