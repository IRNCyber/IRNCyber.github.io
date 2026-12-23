"use client";

import React, { useState, useRef, useEffect } from "react";
import { Palette, Moon, Sun, Check } from "lucide-react";
import { useTheme } from "next-themes";
import { useColorTheme, type ThemeColor } from "@/context/color-theme-context";

export function ThemeCustomizer() {
  const [open, setOpen] = useState(false);
  const { currentColor, setColor, availableColors } = useColorTheme();
  const { resolvedTheme, setTheme } = useTheme();
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  const isDark = resolvedTheme === "dark";
  const activeColor = isDark
    ? currentColor.hex
    : currentColor.lightHex ?? currentColor.hex;

  return (
    <div className="relative" ref={menuRef}>
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label="Customize theme and accent colors"
        title="Customize theme & colors"
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[var(--muted)] border border-[var(--border)] hover:border-[var(--primary)] text-[var(--foreground)] hover:text-[var(--primary)] transition-all text-xs font-semibold focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--primary)]"
      >
        <span
          className="w-2.5 h-2.5 rounded-full flex-shrink-0 transition-transform duration-200"
          style={{ backgroundColor: activeColor }}
        />
        <Palette className="w-3.5 h-3.5 text-zinc-400" />
      </button>

      {/* Popover Menu */}
      {open && (
        <div
          role="dialog"
          aria-label="Theme & Color Settings"
          className="absolute right-0 top-full mt-3 z-[60] w-[min(20rem,calc(100vw-2rem))] max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain p-4 rounded-2xl border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] shadow-2xl shadow-black/25 animate-fade-in"
        >
          {/* Accent Color Section */}
          <div className="mb-3">
            <span className="text-[10px] font-mono text-[var(--muted-foreground)] uppercase tracking-[0.16em] block mb-3">
              Accent Color
            </span>
            <div className="grid grid-cols-2 gap-2">
              {availableColors.map((col) => {
                const isActive = currentColor.id === col.id;
                return (
                  <button
                    key={col.id}
                    type="button"
                    onClick={() => {
                      setColor(col);
                    }}
                    className={`min-w-0 flex items-center gap-2 p-2.5 rounded-xl border text-left transition-all ${
                      isActive
                        ? "border-[var(--primary)] bg-white/[0.06] shadow-sm"
                        : "border-[var(--border)] hover:border-[var(--primary)] bg-[var(--muted)]"
                    }`}
                    title={col.name}
                  >
                    <span
                      className="w-4 h-4 rounded-full flex-shrink-0 flex items-center justify-center"
                      style={{ backgroundColor: col.hex }}
                    >
                      {isActive && <Check className="w-2.5 h-2.5 text-black stroke-[3]" />}
                    </span>
                    <span className="min-w-0 text-xs text-[var(--foreground)] font-medium font-sans whitespace-nowrap">
                      {col.name.split(" ")[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Theme Mode Section */}
          <div className="pt-3 border-t border-[var(--border)]">
            <span className="text-[10px] font-mono text-[var(--muted-foreground)] uppercase tracking-wider block mb-2">
              Theme Mode
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => setTheme("dark")}
                className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-xs font-medium border transition-colors ${
                  isDark
                    ? "bg-[var(--primary)]/15 border-[var(--primary)] text-[var(--primary)]"
                    : "bg-[var(--muted)] border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }`}
              >
                <Moon className="w-3.5 h-3.5" />
                <span>Dark</span>
              </button>
              <button
                type="button"
                onClick={() => setTheme("light")}
                className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-xs font-medium border transition-colors ${
                  !isDark
                    ? "bg-[var(--primary)]/15 border-[var(--primary)] text-[var(--primary)]"
                    : "bg-[#141922] border-white/[0.06] text-zinc-400 hover:text-white"
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
                <span>Light</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
