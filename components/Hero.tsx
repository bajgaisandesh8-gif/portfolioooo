"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Github, Compass } from "lucide-react";
import CommandPalette from "./CommandPalette";
import RotatingRole from "./RotatingRole";

const rise = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

export default function Hero() {
  return (
    <section id="top" className="split-hero relative mx-auto flex min-h-[calc(100svh-5rem)] max-w-7xl flex-col justify-center px-5 pb-12 pt-28 lg:px-8">
      <div className="split-hero-grid">
        <motion.div
          className="split-hero-intro"
          initial="hidden"
          animate="visible"
          variants={rise}
          transition={{ duration: 0.7, delay: 0.18 }}
        >
          <p className="split-kicker"><span /> HELLO, I’M</p>
          <h1 className="split-name">
            <span>SANDESH</span>
            <span className="grad">BAJGAI<span className="split-period">.</span></span>
          </h1>
          <p className="split-intro-copy">
            A Computer Science student from Itahari, Nepal, learning by building, testing and documenting real projects.
          </p>
          <div className="split-socials">
            <a href="https://github.com/bajgaisandesh8-gif" target="_blank" rel="noreferrer" aria-label="GitHub profile">
              <Github size={16} /> <span>GITHUB</span> <ArrowUpRight size={13} />
            </a>
            <a href="https://www.linkedin.com/in/sandesh-bajgai-4644523b2/" target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
              <span className="split-linkedin-mark">in</span> <span>LINKEDIN</span> <ArrowUpRight size={13} />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="split-portrait-column"
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.12, ease: [0.2, 0.75, 0.25, 1] }}
        >
          <div className="split-portrait-halo" aria-hidden="true" />
          <div className="split-portrait-orbit split-portrait-orbit-a" aria-hidden="true" />
          <div className="split-portrait-orbit split-portrait-orbit-b" aria-hidden="true" />
          <div className="split-portrait-frame">
            <Image
              src="/sandesh.jpg"
              alt="Portrait of Sandesh Bajgai"
              fill
              priority
              sizes="(min-width: 1024px) 34vw, (min-width: 640px) 48vw, 76vw"
              className="split-portrait-image"
            />
            <div className="split-portrait-shade" />
          </div>
          <div className="split-photo-index"><span>SB</span> / 01</div>
          <div className="split-location-tag"><span /> ITAHARI, NEPAL</div>
        </motion.div>

        <motion.div
          className="split-hero-focus"
          initial="hidden"
          animate="visible"
          variants={rise}
          transition={{ duration: 0.7, delay: 0.38 }}
        >
          <p className="split-kicker split-kicker-right">WHAT I’M INTO</p>
          <div className="split-role-wrap">
            <RotatingRole />
          </div>
          <p className="split-focus-copy">
            Curious about how systems connect, how they fail, and how thoughtful software can make them better.
          </p>
          <div className="split-focus-rule" />
          <p className="split-current-label">CURRENT DIRECTION</p>
          <p className="split-current-value">Cybersecurity <span>·</span> Networking <span>·</span> Software</p>
          <a href="#projects" className="split-explore-link">
            EXPLORE MY WORK <ArrowDown size={15} />
          </a>
        </motion.div>
      </div>

      <motion.div
        className="split-hero-bottom"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.72, duration: 0.6 }}
      >
        <div className="split-bottom-note">
          <span className="split-bottom-dot" />
          LEARNING IN PUBLIC · BUILDING WITH PURPOSE
        </div>
        <div className="split-bottom-search">
          <CommandPalette />
          <span>CTRL K TO EXPLORE</span>
        </div>
        <a href="#topology" className="split-scroll-link">
          SCROLL TO EXPLORE <Compass size={14} />
        </a>
      </motion.div>
    </section>
  );
}
