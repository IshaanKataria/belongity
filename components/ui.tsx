"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";
import type { Person } from "@/lib/data";

/* ---------------------------------- Button --------------------------------- */

export function PrimaryButton({
  children,
  onClick,
  variant = "primary",
  disabled,
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "ghost" | "dark";
  disabled?: boolean;
  className?: string;
}) {
  const styles =
    variant === "primary"
      ? "bg-coral text-white shadow-soft"
      : variant === "dark"
        ? "bg-ink text-cream"
        : "bg-white/70 text-ink ring-1 ring-ink/10";
  return (
    <motion.button
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      onClick={onClick}
      disabled={disabled}
      className={`flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 font-display text-lg font-semibold transition-opacity disabled:opacity-40 ${styles} ${className}`}
    >
      {children}
    </motion.button>
  );
}

/* ----------------------------------- Chip ---------------------------------- */

export function Chip({
  children,
  emoji,
  selected,
  onClick,
}: {
  children: React.ReactNode;
  emoji?: string;
  selected?: boolean;
  onClick?: () => void;
}) {
  return (
    <motion.button
      whileTap={{ scale: 0.92 }}
      onClick={onClick}
      className={`flex items-center gap-2 rounded-full border-2 px-4 py-3 text-left font-semibold transition-colors ${
        selected
          ? "border-coral bg-coral text-white shadow-soft"
          : "border-ink/10 bg-white text-ink"
      }`}
    >
      {emoji && (
        <span className="emoji text-xl leading-none">{emoji}</span>
      )}
      <span className="text-[15px]">{children}</span>
    </motion.button>
  );
}

/* ---------------------------------- Avatar --------------------------------- */

export function Avatar({
  person,
  size = 48,
  showFlag = true,
}: {
  person: Person;
  size?: number;
  showFlag?: boolean;
}) {
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <div
        className="flex h-full w-full items-center justify-center rounded-full font-display font-semibold text-white"
        style={{
          backgroundImage: `linear-gradient(135deg, ${person.grad[0]}, ${person.grad[1]})`,
          fontSize: size * 0.36,
        }}
      >
        {person.initials}
      </div>
      {showFlag && (
        <span
          className="emoji absolute -bottom-1 -right-1 grid place-items-center rounded-full bg-white shadow-sm"
          style={{
            width: size * 0.46,
            height: size * 0.46,
            fontSize: size * 0.26,
          }}
        >
          {person.flag}
        </span>
      )}
    </div>
  );
}

/* ------------------------------- Progress bar ------------------------------ */

export function ProgressBar({ value }: { value: number }) {
  return (
    <div className="h-2.5 w-full overflow-hidden rounded-full bg-ink/10">
      <motion.div
        className="h-full rounded-full bg-coral"
        initial={false}
        animate={{ width: `${Math.round(value * 100)}%` }}
        transition={{ type: "spring", stiffness: 180, damping: 24 }}
      />
    </div>
  );
}

/* ----------------------------------- Dots ---------------------------------- */

export function LoadingDots() {
  return (
    <span className="inline-flex gap-1.5">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-2 w-2 rounded-full bg-coral"
          animate={{ y: [0, -6, 0], opacity: [0.4, 1, 0.4] }}
          transition={{
            duration: 0.9,
            repeat: Infinity,
            delay: i * 0.15,
            ease: "easeInOut",
          }}
        />
      ))}
    </span>
  );
}

/* --------------------------------- Confetti -------------------------------- */

const CONFETTI_COLORS = [
  "#ff6b5c",
  "#ffc24b",
  "#54cfba",
  "#b6a3e8",
  "#ffd6c6",
  "#f06292",
];

export function Confetti({ count = 48 }: { count?: number }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 7 + Math.random() * 8,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        drift: (Math.random() - 0.5) * 140,
        rotate: Math.random() * 720 - 360,
        duration: 1.5 + Math.random() * 1,
        delay: Math.random() * 0.3,
        round: Math.random() > 0.5,
      })),
    [count],
  );

  return (
    <div className="pointer-events-none absolute inset-0 z-50 overflow-hidden">
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          className="absolute"
          style={{
            left: `${p.left}%`,
            top: "-8%",
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            borderRadius: p.round ? "9999px" : "2px",
          }}
          initial={{ y: 0, x: 0, rotate: 0, opacity: 1 }}
          animate={{
            y: ["0%", "115%"],
            x: p.drift,
            rotate: p.rotate,
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: "easeIn",
            times: [0, 0.85, 1],
          }}
        />
      ))}
    </div>
  );
}
