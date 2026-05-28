"use client";

import { motion } from "framer-motion";
import { POD } from "@/lib/data";
import { Avatar } from "@/components/ui";

const STEPS = [
  { e: "🧩", t: "Match into a pod of 6 future students like you" },
  { e: "⚡", t: "A 2-minute quest every week before day one" },
  { e: "🎓", t: "Arrive already knowing people, not starting cold" },
];

// Desktop-only left identity panel shared across the onboarding screens
// (Splash / Quiz / Matching) so the brand stays consistent.
export default function BrandPanel() {
  return (
    <div className="brand-panel relative hidden flex-col justify-between overflow-hidden p-12 text-white md:flex">
      <motion.span
        className="emoji animate-floaty-slow pointer-events-none absolute right-10 top-24 text-4xl opacity-80"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.8 }}
      >
        ✈️
      </motion.span>
      <motion.span
        className="emoji animate-floaty pointer-events-none absolute bottom-32 right-20 text-3xl opacity-80"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.8 }}
      >
        🌏
      </motion.span>

      <p className="font-display text-3xl font-bold">Belongity</p>

      <div>
        <h2 className="font-display text-[3.25rem] font-bold leading-[1.05]">
          Belong
          <br />
          before you land.
        </h2>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-white/90">
          The months before day one are the loneliest. We fix that — before
          you even pack a bag.
        </p>

        <div className="mt-8 space-y-3">
          {STEPS.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.12 }}
              className="flex items-center gap-3"
            >
              <span className="emoji grid h-10 w-10 place-items-center rounded-2xl bg-white/15 text-xl">
                {s.e}
              </span>
              <span className="text-[15px] font-medium text-white/90">
                {s.t}
              </span>
            </motion.div>
          ))}
        </div>

        <div className="mt-9 flex items-center gap-3">
          <div className="flex -space-x-3">
            {POD.slice(0, 5).map((p) => (
              <div key={p.id} className="rounded-full ring-4 ring-white/30">
                <Avatar person={p} size={44} showFlag={false} />
              </div>
            ))}
          </div>
          <span className="text-sm font-medium text-white/80">
            your pod is forming…
          </span>
        </div>
      </div>

      <p className="text-sm text-white/70">Made for future Monash students</p>
    </div>
  );
}
