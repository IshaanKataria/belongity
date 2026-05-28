"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { POD } from "@/lib/data";
import { Avatar, LoadingDots } from "@/components/ui";

const LINES = [
  "Reading your vibe ✨",
  "Finding people who get it 🫶",
  "Matching on what you’re nervous about…",
  "Building your pod 🎉",
];

const R = 94;

export default function Matching({ onDone }: { onDone: () => void }) {
  const [line, setLine] = useState(0);

  useEffect(() => {
    const tick = setInterval(
      () => setLine((l) => Math.min(l + 1, LINES.length - 1)),
      620,
    );
    const done = setTimeout(onDone, 2400);
    return () => {
      clearInterval(tick);
      clearTimeout(done);
    };
  }, [onDone]);

  return (
    <div className="flex h-full flex-col items-center justify-center px-7">
      <div className="relative grid h-64 w-64 place-items-center">
        {/* expanding rings */}
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="absolute rounded-full border-2 border-coral/40"
            style={{ width: 110, height: 110 }}
            animate={{ scale: [0.7, 1.9], opacity: [0.5, 0] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.55,
              ease: "easeOut",
            }}
          />
        ))}

        {/* orbiting pod */}
        <motion.div
          className="absolute inset-0"
          animate={{ rotate: 360 }}
          transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
        >
          {POD.map((p, i) => {
            const a = (i / POD.length) * 2 * Math.PI - Math.PI / 2;
            return (
              <motion.div
                key={p.id}
                className="absolute"
                style={{
                  left: `calc(50% + ${Math.cos(a) * R}px)`,
                  top: `calc(50% + ${Math.sin(a) * R}px)`,
                  translate: "-50% -50%",
                }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1 + i * 0.08, type: "spring" }}
              >
                <Avatar person={p} size={42} showFlag={false} />
              </motion.div>
            );
          })}
        </motion.div>

        {/* core */}
        <motion.div
          className="relative z-10 grid h-20 w-20 place-items-center rounded-full bg-coral shadow-soft"
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="emoji text-3xl">🧭</span>
        </motion.div>
      </div>

      <h2 className="mt-10 font-display text-2xl font-bold text-ink">
        Finding your pod <LoadingDots />
      </h2>
      <motion.p
        key={line}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-2 text-[15px] font-medium text-ink-soft"
      >
        {LINES[line]}
      </motion.p>
    </div>
  );
}
