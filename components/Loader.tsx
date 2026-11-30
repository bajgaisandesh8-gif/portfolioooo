"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export default function Loader() {
  const [visible, setVisible] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let minimumElapsed = false;
    let pageLoaded = document.readyState === "complete";
    let dismissed = false;

    const dismissIfReady = () => {
      if (minimumElapsed && pageLoaded && !dismissed) {
        dismissed = true;
        setVisible(false);
      }
    };

    const minimumTimer = window.setTimeout(() => {
      minimumElapsed = true;
      dismissIfReady();
    }, 1050);

    const safetyTimer = window.setTimeout(() => {
      if (!dismissed) {
        dismissed = true;
        setVisible(false);
      }
    }, 4500);

    const onLoad = () => {
      pageLoaded = true;
      dismissIfReady();
    };

    if (!pageLoaded) {
      window.addEventListener("load", onLoad, { once: true });
    } else {
      dismissIfReady();
    }

    return () => {
      window.clearTimeout(minimumTimer);
      window.clearTimeout(safetyTimer);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={
            reduceMotion
              ? { opacity: 0, transition: { duration: 0.15 } }
              : {
                  opacity: 0,
                  y: -24,
                  scale: 1.015,
                  transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] },
                }
          }
          className="portfolio-intro fixed inset-0 z-[200] grid place-items-center overflow-hidden"
          role="status"
          aria-label="Loading Sandesh Bajgai portfolio"
        >
          <div className="portfolio-intro-grid" aria-hidden="true" />
          <div className="portfolio-intro-orbit portfolio-intro-orbit-one" aria-hidden="true" />
          <div className="portfolio-intro-orbit portfolio-intro-orbit-two" aria-hidden="true" />
          <div className="portfolio-intro-content relative z-10 w-[min(88vw,720px)]">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="mb-8 flex items-center justify-between gap-4 text-[9px] font-bold tracking-[.22em] text-white/45 sm:text-[10px]"
            >
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_12px_rgba(110,231,183,.9)]" />
                SB / PERSONAL PORTFOLIO
              </span>
              <span>ITAHARI, NEPAL <span className="text-white/20">—</span> 2026</span>
            </motion.div>

            <div className="overflow-hidden">
              <motion.p
                initial={{ opacity: 0, y: "110%" }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-[clamp(1rem,2.5vw,1.35rem)] font-semibold tracking-[.22em] text-white/65"
              >
                WELCOME TO
              </motion.p>
            </div>

            <div className="mt-2 overflow-hidden">
              <motion.h1
                initial={{ opacity: 0, y: "110%" }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.78, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-[clamp(2.8rem,10vw,6.8rem)] font-extrabold leading-[.9] tracking-[-.075em] text-white"
              >
                SANDESH&apos;S
              </motion.h1>
            </div>
            <div className="overflow-hidden">
              <motion.h2
                initial={{ opacity: 0, y: "110%" }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.78, delay: 0.43, ease: [0.22, 1, 0.36, 1] }}
                className="grad font-display text-[clamp(2.8rem,10vw,6.8rem)] font-extrabold leading-[.9] tracking-[-.075em]"
              >
                PORTFOLIO<span className="text-cyan">.</span>
              </motion.h2>
            </div>

            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.72, ease: "easeOut" }}
              className="portfolio-intro-rule mt-8 origin-left"
            />

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.86, duration: 0.45 }}
              className="mt-4 flex flex-col justify-between gap-3 text-[9px] font-semibold tracking-[.2em] text-white/40 sm:flex-row sm:items-center"
            >
              <span>CYBERSECURITY <span className="px-1 text-emerald-300/70">/</span> NETWORKING <span className="px-1 text-emerald-300/70">/</span> BUILDING</span>
              <span className="flex items-center gap-2">
                <span className="portfolio-intro-pulse" />
                PREPARING YOUR EXPERIENCE
              </span>
            </motion.div>
          </div>

          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="absolute bottom-7 right-6 font-display text-xs font-bold tracking-[.18em] text-white/25 sm:right-10"
            aria-hidden="true"
          >
            S / B
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
