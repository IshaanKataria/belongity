"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { POD } from "@/lib/data";
import type { Answers } from "@/components/Quiz";
import { Avatar, Confetti, PrimaryButton } from "@/components/ui";

export default function PodReveal({
  answers,
  onContinue,
}: {
  answers: Answers;
  onContinue: () => void;
}) {
  const [fire, setFire] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setFire(false), 2600);
    return () => clearTimeout(t);
  }, []);

  const pick = answers.nervous ?? "making friends";
  const shared = POD.filter((p) => p.nervous === pick).length;

  return (
    <div className="no-scrollbar relative h-full overflow-y-auto px-6 pb-8 pt-12">
      {fire && <Confetti />}

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <p className="font-semibold text-coral-deep">It’s a match 🎉</p>
        <h1 className="mt-1 font-display text-[32px] font-bold leading-tight text-ink">
          Meet your pod
        </h1>
        <p className="mt-1 text-[15px] text-ink-soft">
          6 people who just get it.
        </p>
      </motion.div>

      {/* shared bond */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 160, damping: 16 }}
        className="mt-5 rounded-4xl bg-coral p-5 text-white shadow-soft"
      >
        <p className="text-sm font-semibold opacity-90">You’re not alone 🫶</p>
        <p className="mt-1 font-display text-xl font-semibold leading-snug">
          {shared > 0
            ? `You + ${shared} others are nervous about ${pick}.`
            : `Your whole pod knows the pre-move nerves too.`}
        </p>
      </motion.div>

      {/* members */}
      <div className="mt-5 space-y-3">
        {POD.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.09 }}
            className="flex gap-3 rounded-4xl bg-white p-4 shadow-card"
          >
            <Avatar person={p} size={52} />
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-ink">
                  {p.name}
                </h3>
                <span className="shrink-0 text-xs font-medium text-ink-soft">
                  {p.course}
                </span>
              </div>
              <p className="text-xs text-ink-soft">
                from {p.city} {p.flag}
              </p>
              <div className="mt-2 inline-flex items-center rounded-full bg-peach-soft px-2.5 py-1 text-xs font-semibold text-coral-deep">
                also loves {p.interest}
              </div>
              <p className="mt-2 text-[13px] leading-snug text-ink/80">
                “{p.line}”
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="mt-6"
      >
        <PrimaryButton onClick={onContinue}>
          This week’s quest →
        </PrimaryButton>
      </motion.div>
    </div>
  );
}
