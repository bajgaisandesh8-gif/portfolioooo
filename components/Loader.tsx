"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
export default function Loader() {
  const [n, setN] = useState(0), [done, setDone] = useState(false);
  useEffect(() => {
    const t = setInterval(() => setN((v) => Math.min(100, v + 7 + Math.random() * 9)), 90);
    return () => clearInterval(t);
  }, []);
  useEffect(() => { if (n >= 100) { const t = setTimeout(() => setDone(true), 300); return () => clearTimeout(t); } }, [n]);
  return (
    <AnimatePresence>{!done && (
      <motion.div exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }} className="fixed inset-0 z-[200] grid place-items-center bg-black" role="status" aria-label="Loading">
        <div className="w-64 text-center">
          <p className="font-display text-5xl font-extrabold">SB</p>
          <div className="mt-6 h-px w-full bg-white/10"><div className="h-px bg-gradient-to-r from-cyan to-violet transition-[width] duration-100" style={{ width: `${n}%` }} /></div>
          <p className="mt-3 text-sm text-mist">Initialising {Math.floor(n)}%</p>
        </div>
      </motion.div>)}</AnimatePresence>
  );
}
