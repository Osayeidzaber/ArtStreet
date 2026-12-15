"use client";

import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowUp } from "lucide-react";
import { useState } from "react";

export function BackToTop() {
  const { scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(false);
  useMotionValueEvent(scrollYProgress, "change", (v) => setVisible(v > 0.08));

  return (
    <motion.button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.8 }}
      style={{ pointerEvents: visible ? "auto" : "none" }}
      className="fixed bottom-5 right-5 z-40 grid h-12 w-12 place-items-center rounded-full bg-ink"
    >
      <svg className="absolute inset-0 -rotate-90" viewBox="0 0 48 48" aria-hidden>
        <circle cx="24" cy="24" r="22" fill="none" stroke="#1A1F1C" strokeWidth="2" />
        <motion.circle cx="24" cy="24" r="22" fill="none" stroke="#1FAF6B" strokeWidth="2" style={{ pathLength: scrollYProgress }} />
      </svg>
      <ArrowUp size={16} />
    </motion.button>
  );
}
