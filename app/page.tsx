"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Splash from "@/components/Splash";
import Quiz, { type Answers } from "@/components/Quiz";
import Matching from "@/components/Matching";
import PodReveal from "@/components/PodReveal";
import Quest from "@/components/Quest";
import Feed from "@/components/Feed";
import Passport from "@/components/Passport";
import BottomNav, { type Tab } from "@/components/BottomNav";
import DesktopNav from "@/components/DesktopNav";

type Screen = "splash" | "quiz" | "matching" | Tab;
const HOME: Tab[] = ["pod", "quest", "feed", "passport"];

export default function Home() {
  const [screen, setScreen] = useState<Screen>("splash");
  const [answers, setAnswers] = useState<Answers>({ vibes: [] });
  const [intro, setIntro] = useState<string | null>(null);
  const [streak, setStreak] = useState(0);
  const [stamps, setStamps] = useState<string[]>([]);

  const addStamp = (id: string) =>
    setStamps((s) => (s.includes(id) ? s : [...s, id]));

  // stamps fill in as you explore your pod
  useEffect(() => {
    if (screen === "pod") addStamp("my-people");
    if (screen === "feed") {
      addStamp("mentor");
      addStamp("scary-q");
    }
  }, [screen]);

  const suggestedIntro = `Hi pod! Moving from ${
    answers.from ?? "Jakarta"
  } to study ${answers.course ?? "Business"} 👋${
    answers.vibes[0] ? ` big on ${answers.vibes[0]}` : ""
  } — can’t wait to meet you all`;

  const isHome = HOME.includes(screen as Tab);

  function render() {
    switch (screen) {
      case "splash":
        return <Splash onStart={() => setScreen("quiz")} />;
      case "quiz":
        return (
          <Quiz
            onComplete={(a) => {
              setAnswers(a);
              setScreen("matching");
            }}
          />
        );
      case "matching":
        return <Matching onDone={() => setScreen("pod")} />;
      case "pod":
        return (
          <PodReveal answers={answers} onContinue={() => setScreen("quest")} />
        );
      case "quest":
        return (
          <Quest
            completed={intro !== null}
            streak={streak}
            suggestedIntro={suggestedIntro}
            intro={intro}
            onPost={(t) => {
              setIntro(t);
              setStreak((s) => (s === 0 ? 1 : s));
              addStamp("showed-up");
            }}
            onGoFeed={() => setScreen("feed")}
          />
        );
      case "feed":
        return <Feed intro={intro} />;
      case "passport":
        return <Passport earned={stamps} />;
    }
  }

  return (
    <div className="relative flex h-dvh flex-col bg-cream">
      {isHome && (
        <DesktopNav
          active={screen as Tab}
          streak={streak}
          onNavigate={(t) => setScreen(t)}
        />
      )}

      <main className="relative min-h-0 flex-1 md:flex md:justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={screen}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="h-full w-full md:max-w-[720px]"
          >
            {render()}
          </motion.div>
        </AnimatePresence>
      </main>

      {isHome && (
        <BottomNav active={screen as Tab} onNavigate={(t) => setScreen(t)} />
      )}
    </div>
  );
}
