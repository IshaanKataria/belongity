"use client";

import { motion } from "framer-motion";
import { STAMPS } from "@/lib/data";
import { ProgressBar } from "@/components/ui";

export default function Passport({ earned }: { earned: string[] }) {
  const count = earned.length;

  return (
    <div className="no-scrollbar h-full overflow-y-auto px-6 pb-8 pt-12">
      <h1 className="font-display text-[28px] font-bold leading-tight text-ink">
        Your passport 🛂
      </h1>
      <p className="mt-1 text-[15px] text-ink-soft">
        Collect stamps on your way to day one.
      </p>

      <div className="mt-4 flex items-center gap-3">
        <ProgressBar value={count / STAMPS.length} />
        <span className="shrink-0 font-display text-sm font-bold text-ink">
          {count}/{STAMPS.length}
        </span>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        {STAMPS.map((s, i) => {
          const got = earned.includes(s.id);
          return (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className={`relative flex aspect-square flex-col items-center justify-center gap-2 rounded-4xl p-3 text-center ${
                got
                  ? "bg-white shadow-card"
                  : "border-2 border-dashed border-ink/12 bg-white/30"
              }`}
            >
              <span
                className={`emoji text-4xl ${got ? "" : "opacity-40 grayscale"}`}
              >
                {got ? s.emoji : "🔒"}
              </span>
              <span
                className={`text-xs font-semibold leading-tight ${
                  got ? "text-ink" : "text-ink-soft/70"
                }`}
              >
                {s.label}
              </span>
              {got && (
                <span className="absolute right-2 top-2 grid h-5 w-5 place-items-center rounded-full bg-mint text-[11px] font-bold text-white">
                  ✓
                </span>
              )}
            </motion.div>
          );
        })}
      </div>

      <div className="mt-6 rounded-4xl bg-ink p-5 text-cream">
        <p className="font-display text-lg font-semibold leading-snug">
          By day one you’ll arrive knowing 6 people, 3 societies, and your first
          week already planned. 🎓
        </p>
      </div>
    </div>
  );
}
