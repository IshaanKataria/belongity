"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { PEOPLE, POD, MENTOR, SEED_FEED, type FeedMsg } from "@/lib/data";
import { Avatar } from "@/components/ui";

export default function Feed({ intro }: { intro: string | null }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const messages: FeedMsg[] = intro
    ? [...SEED_FEED, { id: "you", authorId: "you", text: intro }]
    : SEED_FEED;

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [intro]);

  return (
    <div className="flex h-full flex-col pt-12">
      {/* header */}
      <div className="px-6 pb-3">
        <h1 className="font-display text-[28px] font-bold leading-tight text-ink">
          Your pod 👥
        </h1>
        <div className="mt-3 flex -space-x-2.5">
          {[...POD, MENTOR].slice(0, 7).map((p) => (
            <div key={p.id} className="rounded-full ring-2 ring-cream">
              <Avatar person={p} size={34} showFlag={false} />
            </div>
          ))}
        </div>
      </div>

      {/* messages */}
      <div
        ref={scrollRef}
        className="no-scrollbar flex-1 space-y-4 overflow-y-auto px-5 pb-6"
      >
        {messages.map((m, i) => {
          const person = PEOPLE[m.authorId];
          const isYou = m.authorId === "you";
          if (isYou) {
            return (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className="flex justify-end"
              >
                <div className="max-w-[78%] rounded-3xl rounded-br-md bg-coral px-4 py-3 text-[14px] leading-snug text-white shadow-soft">
                  {m.text}
                  <span className="mt-1 block text-right text-[10px] font-medium text-white/70">
                    You · just now
                  </span>
                </div>
              </motion.div>
            );
          }
          return (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.05, 0.4) }}
              className="flex gap-2.5"
            >
              <Avatar person={person} size={36} />
              <div className="min-w-0 flex-1">
                <div className="mb-1 flex items-center gap-1.5">
                  <span className="text-[13px] font-semibold text-ink">
                    {person.name}
                  </span>
                  {m.mentor && (
                    <span className="rounded-full bg-coral/15 px-2 py-0.5 text-[10px] font-bold text-coral-deep">
                      MENTOR
                    </span>
                  )}
                </div>
                <div
                  className={`max-w-[88%] rounded-3xl rounded-tl-md px-4 py-3 text-[14px] leading-snug shadow-card ${
                    m.mentor
                      ? "bg-peach-soft text-ink ring-1 ring-coral/20"
                      : "bg-white text-ink"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            </motion.div>
          );
        })}

        {!intro && (
          <div className="rounded-3xl border-2 border-dashed border-ink/15 bg-white/40 p-4 text-center text-sm text-ink-soft">
            Finish <span className="font-semibold text-ink">Quest 1</span> to
            introduce yourself 👋
          </div>
        )}
      </div>
    </div>
  );
}
