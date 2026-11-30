"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const welcome = "WELCOME TO";

export default function Loader() {
  const [visible, setVisible] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(
      () => setVisible(false),
      reduceMotion ? 950 : 2450,
    );
    return () => window.clearTimeout(timer);
  }, [reduceMotion]);

  const reveal = {
    hidden: { opacity: 0, y: 18, filter: "blur(7px)" },
    show: (index: number) => ({
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        delay: reduceMotion ? 0 : 0.28 + index * 0.34,
        duration: reduceMotion ? 0.15 : 0.58,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    }),
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: reduceMotion ? 0 : -24,
            transition: { duration: reduceMotion ? 0.15 : 0.55, ease: "easeInOut" },
          }}
          className="fixed inset-0 z-[200] grid place-items-center overflow-hidden bg-[#05080b] px-5"
          role="status"
          aria-label="Welcome to Sandesh Bajgai portfolio"
        >
          <div className="loader-grid absolute inset-0" aria-hidden="true" />
          <div className="loader-glow loader-glow-one absolute" aria-hidden="true" />
          <div className="loader-glow loader-glow-two absolute" aria-hidden="true" />

          <div className="relative z-10 w-[min(88vw,620px)] text-center">
            <motion.p
              variants={reveal}
              initial="hidden"
              animate="show"
              custom={0}
              className="mb-7 text-[10px] font-semibold tracking-[0.42em] text-emerald-200/80 sm:text-xs"
            >
              {welcome}
            </motion.p>

            <div className="overflow-hidden">
              <motion.h1
                variants={reveal}
                initial="hidden"
                animate="show"
                custom={1}
                className="font-display text-[clamp(2.8rem,10vw,6.4rem)] font-black leading-[0.86] tracking-[-0.075em] text-white"
              >
                SANDESH
              </motion.h1>
            </div>

            <div className="mt-2 overflow-hidden">
              <motion.p
                variants={reveal}
                initial="hidden"
                animate="show"
                custom={2}
                className="grad font-display text-[clamp(2.8rem,10vw,6.4rem)] font-black leading-[0.9] tracking-[-0.075em]"
              >
                BAJGAI<span className="text-cyan">.</span>
              </motion.p>
            </div>

            <motion.div
              variants={reveal}
              initial="hidden"
              animate="show"
              custom={3}
              className="mt-8 flex items-center justify-center gap-3"
            >
              <span className="h-px w-8 bg-emerald-300/50" />
              <span className="text-[10px] font-semibold tracking-[0.32em] text-mist/75 sm:text-xs">
                PORTFOLIO <span className="text-emerald-300">·</span> 2026
              </span>
              <span className="h-px w-8 bg-emerald-300/50" />
            </motion.div>

            <div className="mx-auto mt-12 h-px w-full max-w-[340px] overflow-hidden bg-white/10">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  delay: reduceMotion ? 0 : 0.35,
                  duration: reduceMotion ? 0.3 : 1.75,
                  ease: "easeInOut",
                }}
                className="h-full origin-left bg-gradient-to-r from-emerald-300 via-cyan to-violet"
              />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: reduceMotion ? 0 : 1.25, duration: 0.35 }}
              className="mt-4 text-[9px] font-medium tracking-[0.3em] text-mist/45"
            >
              CURIOSITY INTO CREATION
            </motion.p>
          </div>

          <span className="absolute bottom-7 left-7 text-[9px] tracking-[0.2em] text-white/25">
            SB<span className="text-emerald-300">/</span>01
          </span>
          <span className="absolute bottom-7 right-7 text-[9px] tracking-[0.2em] text-white/25">
            ITAHARI, NEPAL
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
