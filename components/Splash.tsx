"use client";

import { motion } from "framer-motion";
import { PrimaryButton, Avatar } from "@/components/ui";
import { POD } from "@/lib/data";

const FLOATERS = [
  { e: "🌏", x: "8%", y: "14%", d: 0, cls: "animate-floaty" },
  { e: "✈️", x: "78%", y: "10%", d: 0.6, cls: "animate-floaty-slow" },
  { e: "🧳", x: "84%", y: "62%", d: 0.3, cls: "animate-floaty" },
  { e: "☕", x: "10%", y: "66%", d: 0.9, cls: "animate-floaty-slow" },
  { e: "🎓", x: "50%", y: "6%", d: 0.4, cls: "animate-floaty" },
];

export default function Splash({ onStart }: { onStart: () => void }) {
  return (
    <div className="relative flex h-full flex-col overflow-hidden px-7 pb-9 pt-14">
      {/* ambient floaters */}
      {FLOATERS.map((f, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 0.9, scale: 1 }}
          transition={{ delay: 0.3 + f.d, duration: 0.6 }}
          className={`emoji pointer-events-none absolute text-3xl ${f.cls}`}
          style={{ left: f.x, top: f.y }}
        >
          {f.e}
        </motion.span>
      ))}

      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="rounded-full bg-coral/10 px-4 py-1.5 text-sm font-semibold text-coral-deep"
        >
          🎉 You just accepted your offer
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.55 }}
          className="mt-5 font-display text-6xl font-bold leading-none text-coral"
        >
          Belongity
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.16, duration: 0.55 }}
          className="mt-3 font-display text-2xl font-semibold text-ink"
        >
          Belong before you land.
        </motion.p>

        {/* pod-forming cluster */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 160, damping: 16 }}
          className="mt-9 flex flex-col items-center gap-3"
        >
          <div className="flex -space-x-3">
            {POD.slice(0, 5).map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 + i * 0.08 }}
                className="rounded-full ring-4 ring-cream"
              >
                <Avatar person={p} size={50} showFlag={false} />
              </motion.div>
            ))}
          </div>
          <p className="text-sm font-semibold text-ink-soft">
            your pod of 6 is forming…
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-7 max-w-[16rem] text-[15px] leading-relaxed text-ink-soft text-balance"
        >
          The months before day one are the loneliest. Let&apos;s make sure you
          arrive already knowing people.
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55, duration: 0.5 }}
      >
        <PrimaryButton onClick={onStart}>You&apos;re in! Start →</PrimaryButton>
        <p className="mt-3 text-center text-xs text-ink-soft">
          2 minutes · made for future Monash students
        </p>
      </motion.div>
    </div>
  );
}
