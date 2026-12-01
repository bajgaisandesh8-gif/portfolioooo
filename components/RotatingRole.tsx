"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const roles = [
  "Cybersecurity learner",
  "Software developer in training",
  "Computer Science student",
  "Networking enthusiast",
];

export default function RotatingRole() {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const interval = window.setInterval(() => {
      setActive((current) => (current + 1) % roles.length);
    }, 2600);
    return () => window.clearInterval(interval);
  }, [reduceMotion]);

  return (
    <p
      className="hero-role flex min-h-10 items-center gap-3 text-sm font-semibold tracking-wide sm:text-base"
      aria-label="Cybersecurity learner, software developer in training, Computer Science student, networking enthusiast"
    >
      <span className="hero-role-mark" aria-hidden="true" />
      <span className="text-mist" aria-hidden="true">I AM A</span>
      <span className="relative inline-grid min-w-0">
        <span className="invisible col-start-1 row-start-1" aria-hidden="true">
          Computer Science student
        </span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={roles[active]}
            initial={reduceMotion ? false : { opacity: 0, y: 12, filter: "blur(5px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -12, filter: "blur(5px)" }}
            transition={{ duration: 0.32, ease: "easeOut" }}
            className="grad absolute left-0 top-0 whitespace-nowrap"
            aria-hidden="true"
          >
            {roles[active]}
          </motion.span>
        </AnimatePresence>
      </span>
    </p>
  );
}
