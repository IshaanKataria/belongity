"use client";

import { motion } from "framer-motion";

export type Tab = "pod" | "quest" | "feed" | "passport";

const TABS: { id: Tab; label: string; emoji: string }[] = [
  { id: "pod", label: "Pod", emoji: "👥" },
  { id: "quest", label: "Quest", emoji: "⚡" },
  { id: "feed", label: "Feed", emoji: "💬" },
  { id: "passport", label: "Passport", emoji: "🛂" },
];

export default function BottomNav({
  active,
  onNavigate,
}: {
  active: Tab;
  onNavigate: (t: Tab) => void;
}) {
  return (
    <nav className="relative z-30 flex shrink-0 items-stretch justify-around border-t border-ink/8 bg-cream/90 px-2 pb-6 pt-2 backdrop-blur md:hidden">
      {TABS.map((t) => {
        const on = t.id === active;
        return (
          <button
            key={t.id}
            onClick={() => onNavigate(t.id)}
            className="relative flex flex-1 flex-col items-center gap-0.5 py-1.5"
          >
            {on && (
              <motion.span
                layoutId="navpill"
                className="absolute inset-x-3 inset-y-0 -z-0 rounded-2xl bg-coral/12"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            <span
              className={`emoji text-xl transition-transform ${on ? "scale-110" : "opacity-50 grayscale"}`}
            >
              {t.emoji}
            </span>
            <span
              className={`text-[11px] font-semibold ${on ? "text-coral-deep" : "text-ink-soft/70"}`}
            >
              {t.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
