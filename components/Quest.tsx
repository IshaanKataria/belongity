"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { QUESTS } from "@/lib/data";
import { Confetti, PrimaryButton } from "@/components/ui";

const SUGGESTIONS = [
  "Hi pod! Moving from Jakarta to study Business 👋 big on the gym + good coffee",
  "Heyy 🙌 international student here, equal parts excited and terrified. let’s do this!",
];

export default function Quest({
  completed,
  streak,
  suggestedIntro,
  intro,
  onPost,
  onGoFeed,
}: {
  completed: boolean;
  streak: number;
  suggestedIntro: string;
  intro: string | null;
  onPost: (text: string) => void;
  onGoFeed: () => void;
}) {
  const [sheet, setSheet] = useState(false);
  const [text, setText] = useState(suggestedIntro);
  const [fire, setFire] = useState(false);
  const hero = QUESTS[0];

  function post() {
    const t = text.trim();
    if (!t) return;
    onPost(t);
    setSheet(false);
    setFire(true);
    setTimeout(() => setFire(false), 2600);
  }

  return (
    <div className="no-scrollbar relative h-full overflow-y-auto px-6 pb-8 pt-12">
      {fire && <Confetti />}

      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-coral-deep">This week</p>
          <h1 className="font-display text-[28px] font-bold leading-tight text-ink">
            Your quest
          </h1>
        </div>
        <div className="flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 shadow-card">
          <span className="emoji text-lg">🔥</span>
          <span className="font-display text-lg font-bold text-ink">
            {streak}
          </span>
          <span className="text-xs font-medium text-ink-soft">day</span>
        </div>
      </div>

      {/* hero quest */}
      <motion.div
        layout
        className="mt-5 overflow-hidden rounded-5xl bg-ink p-6 text-cream shadow-card"
      >
        {!completed ? (
          <>
            <div className="flex items-center gap-2 text-sm font-semibold text-cream/70">
              <span>Quest 1</span>
              <span>·</span>
              <span>{hero.mins} min</span>
            </div>
            <div className="mt-3 flex items-start gap-3">
              <span className="emoji text-4xl">{hero.emoji}</span>
              <h2 className="font-display text-2xl font-bold leading-tight">
                {hero.title}
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-cream/70">
              Break the ice. One line is all it takes — your pod is waiting.
            </p>
            <button
              onClick={() => setSheet(true)}
              className="mt-5 w-full rounded-full bg-coral py-3.5 font-display text-lg font-semibold text-white"
            >
              Start →
            </button>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 14 }}
              className="emoji text-5xl"
            >
              ✅
            </motion.div>
            <h2 className="mt-2 font-display text-2xl font-bold">
              Quest complete!
            </h2>
            <p className="mt-1 text-sm font-semibold text-honey">
              +1 day streak 🔥
            </p>
            {intro && (
              <p className="mx-auto mt-4 max-w-[16rem] rounded-3xl bg-cream/10 px-4 py-3 text-[13px] leading-snug text-cream/90">
                “{intro}”
              </p>
            )}
            <button
              onClick={onGoFeed}
              className="mt-5 w-full rounded-full bg-coral py-3.5 font-display text-lg font-semibold text-white"
            >
              See your pod feed →
            </button>
          </motion.div>
        )}
      </motion.div>

      <p className="mt-4 text-center text-sm font-medium text-ink-soft">
        Quest {completed ? 1 : 1} of 8 · 6 weeks to day one
      </p>

      {/* upcoming */}
      <p className="mt-7 text-sm font-semibold text-ink-soft">Coming up</p>
      <div className="mt-3 space-y-3">
        {QUESTS.slice(1).map((q) => (
          <div
            key={q.id}
            className="flex items-center gap-3 rounded-4xl bg-white/60 p-4 ring-1 ring-ink/5"
          >
            <span className="emoji text-2xl opacity-70 grayscale">{q.emoji}</span>
            <div className="flex-1">
              <p className="font-semibold text-ink/70">{q.title}</p>
              <p className="text-xs text-ink-soft">{q.mins} min</p>
            </div>
            <span className="emoji text-lg">🔒</span>
          </div>
        ))}
      </div>

      {/* post sheet */}
      <AnimatePresence>
        {sheet && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSheet(false)}
              className="absolute inset-0 z-40 bg-ink/40"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
              className="absolute inset-x-0 bottom-0 z-50 rounded-t-5xl bg-cream p-6 pb-8 shadow-phone"
            >
              <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-ink/15" />
              <h3 className="font-display text-xl font-bold text-ink">
                Say hi to your pod 👋
              </h3>
              <p className="mt-1 text-sm text-ink-soft">
                One friendly line. Tap a suggestion or write your own.
              </p>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={3}
                className="mt-4 w-full resize-none rounded-3xl border-2 border-ink/10 bg-white p-4 text-[15px] text-ink outline-none focus:border-coral"
              />
              <div className="mt-3 flex flex-wrap gap-2">
                {SUGGESTIONS.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => setText(s)}
                    className="rounded-full bg-white px-3 py-2 text-left text-xs font-medium text-ink-soft ring-1 ring-ink/10"
                  >
                    {i === 0 ? "✨ Suggested" : "🙌 Casual"}
                  </button>
                ))}
              </div>
              <div className="mt-5">
                <PrimaryButton onClick={post} disabled={!text.trim()}>
                  Post to pod
                </PrimaryButton>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
