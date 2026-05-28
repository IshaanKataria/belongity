"use client";

import type { Tab } from "@/components/BottomNav";

const TABS: { id: Tab; label: string; emoji: string }[] = [
  { id: "pod", label: "Pod", emoji: "👥" },
  { id: "quest", label: "Quest", emoji: "⚡" },
  { id: "feed", label: "Feed", emoji: "💬" },
  { id: "passport", label: "Passport", emoji: "🛂" },
];

export default function DesktopNav({
  active,
  streak,
  onNavigate,
}: {
  active: Tab;
  streak: number;
  onNavigate: (t: Tab) => void;
}) {
  return (
    <header className="sticky top-0 z-30 hidden w-full border-b border-ink/8 bg-cream/80 backdrop-blur md:block">
      <div className="mx-auto flex max-w-[1100px] items-center justify-between px-10 py-3.5">
        <button
          onClick={() => onNavigate("pod")}
          className="font-display text-2xl font-bold text-coral"
        >
          Belongity
        </button>

        <nav className="flex items-center gap-1">
          {TABS.map((t) => {
            const on = t.id === active;
            return (
              <button
                key={t.id}
                onClick={() => onNavigate(t.id)}
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  on
                    ? "bg-coral/12 text-coral-deep"
                    : "text-ink-soft hover:bg-ink/5"
                }`}
              >
                <span className={`emoji ${on ? "" : "grayscale"}`}>
                  {t.emoji}
                </span>
                {t.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 shadow-card">
          <span className="emoji text-base">🔥</span>
          <span className="font-display text-base font-bold text-ink">
            {streak}
          </span>
          <span className="text-xs font-medium text-ink-soft">day</span>
        </div>
      </div>
    </header>
  );
}
