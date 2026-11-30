"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Loader() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 850);
    return () => window.clearTimeout(timer);
  }, []);
  return (
    <AnimatePresence>
      {visible && (
        <motion.div initial={{ opacity: 1 }} exit={{ opacity: 0, y: -18, transition: { duration: 0.45, ease: "easeInOut" } }} className="fixed inset-0 z-[200] grid place-items-center bg-[#05080b]" role="status" aria-label="Loading Sandesh Bajgai portfolio">
          <div className="w-[min(82vw,420px)] text-center">
            <motion.p initial={{ opacity: 0, y: 12, letterSpacing: "0.08em" }} animate={{ opacity: 1, y: 0, letterSpacing: "0.18em" }} transition={{ duration: 0.55, ease: "easeOut" }} className="font-display text-2xl font-extrabold text-white sm:text-3xl">SANDESH BAJGAI<span className="text-emerald-300">.</span></motion.p>
            <div className="mt-7 h-px overflow-hidden bg-white/10"><motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.72, ease: "easeInOut" }} className="h-full origin-left bg-gradient-to-r from-emerald-300 via-cyan to-violet" /></div>
            <p className="mt-3 text-[10px] font-semibold tracking-[0.24em] text-mist/70">PORTFOLIO · 2026</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
