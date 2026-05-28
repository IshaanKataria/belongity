"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { QUIZ } from "@/lib/data";
import { Chip, PrimaryButton, ProgressBar } from "@/components/ui";

export type Answers = {
  from?: string;
  course?: string;
  vibes: string[];
  nervous?: string;
};

export default function Quiz({
  onComplete,
}: {
  onComplete: (a: Answers) => void;
}) {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [answers, setAnswers] = useState<Answers>({ vibes: [] });
  const cur = QUIZ[step];
  const isLast = step === QUIZ.length - 1;

  function advance(next: Answers) {
    if (isLast) onComplete(next);
    else {
      setDir(1);
      setStep((s) => s + 1);
    }
  }

  function back() {
    if (step === 0) return;
    setDir(-1);
    setStep((s) => s - 1);
  }

  function pickSingle(v: string) {
    const next = { ...answers, [cur.id]: v } as Answers;
    setAnswers(next);
    setTimeout(() => advance(next), 320);
  }

  function toggleVibe(v: string) {
    setAnswers((a) => {
      const has = a.vibes.includes(v);
      return { ...a, vibes: has ? a.vibes.filter((x) => x !== v) : [...a.vibes, v] };
    });
  }

  const selectedVibes = answers.vibes;

  return (
    <div className="flex h-full flex-col px-7 pb-8 pt-12">
      {/* header */}
      <div className="flex items-center gap-3">
        <button
          onClick={back}
          disabled={step === 0}
          className="text-2xl text-ink-soft transition-opacity disabled:opacity-0"
          aria-label="Back"
        >
          ←
        </button>
        <div className="flex-1">
          <ProgressBar value={(step + 1) / QUIZ.length} />
        </div>
        <span className="text-sm font-semibold text-ink-soft">
          {step + 1}/{QUIZ.length}
        </span>
      </div>

      <div className="relative flex-1 overflow-hidden">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={cur.id}
            custom={dir}
            initial={{ opacity: 0, x: dir * 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -60 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="flex h-full flex-col pt-8"
          >
            <span className="emoji text-5xl">{cur.emoji}</span>
            <h2 className="mt-4 font-display text-[28px] font-bold leading-tight text-ink">
              {cur.q}
            </h2>
            {cur.sub && (
              <p className="mt-2 text-[15px] text-ink-soft">{cur.sub}</p>
            )}

            <div className="no-scrollbar mt-6 flex-1 overflow-y-auto pb-2">
              {cur.type === "single" ? (
                <div
                  className={`grid gap-3 ${
                    cur.id === "nervous" ? "grid-cols-1" : "grid-cols-2"
                  }`}
                >
                  {cur.options.map((o) => (
                    <Chip
                      key={o.v}
                      emoji={o.e}
                      selected={answers[cur.id as "from" | "course" | "nervous"] === o.v}
                      onClick={() => pickSingle(o.v)}
                    >
                      {o.v}
                    </Chip>
                  ))}
                </div>
              ) : (
                <div className="flex flex-wrap gap-2.5">
                  {cur.options.map((o) => (
                    <Chip
                      key={o.v}
                      emoji={o.e}
                      selected={selectedVibes.includes(o.v)}
                      onClick={() => toggleVibe(o.v)}
                    >
                      {o.v}
                    </Chip>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {cur.type === "multi" && (
        <PrimaryButton
          onClick={() => advance(answers)}
          disabled={selectedVibes.length === 0}
        >
          {selectedVibes.length > 0
            ? `Continue with ${selectedVibes.length} →`
            : "Pick at least one"}
        </PrimaryButton>
      )}
    </div>
  );
}
