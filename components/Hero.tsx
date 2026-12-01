"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, Compass } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import Magnetic from "./Magnetic";
import CommandPalette from "./CommandPalette";
import RotatingRole from "./RotatingRole";

const Scene = dynamic(() => import("./Scene"), { ssr: false });
const PORTRAIT_SRC = "/sandesh.jpg";
// Entrance delay for the CSS `rise-in` animation (see globals.css).
const delay = (seconds: number) => ({ "--d": `${seconds}s` }) as React.CSSProperties;

export default function Hero() {
  const [webgl, setWebgl] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const handleSceneReady = useCallback(() => setSceneReady(true), []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // The 3D portrait reacts to the mouse, so skip the WebGL bundle on touch devices and small screens.
    if (!window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 768px)").matches) return;
    try {
      const canvas = document.createElement("canvas");
      setWebgl(!!(canvas.getContext("webgl2") || canvas.getContext("webgl")));
    } catch {
      setWebgl(false);
    }
  }, []);

  return (
    <section
      id="top"
      className="hero-shell relative z-10 mx-auto grid min-h-[94svh] max-w-7xl items-center gap-8 overflow-x-clip px-5 pb-16 pt-28 lg:grid-cols-[1.08fr_.92fr] lg:px-8"
    >
      <div className="relative z-10 max-w-3xl">
        <p
          className="rise-in hero-eyebrow mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-400/[.07] px-4 py-2 text-[11px] font-semibold tracking-[.18em] text-violet-200"
          style={delay(0.15)}
        >
          <span className="h-2 w-2 rounded-full bg-cyan shadow-[0_0_14px_#8b5cf6]" />
          ITAHARI, NEPAL <span className="text-white/30">/</span> LEARNING IN PUBLIC
        </p>

        <h1 className="font-display text-[clamp(2.2rem,11vw,6rem)] font-extrabold leading-[.82] tracking-[-.075em] lg:text-[clamp(3rem,6.2vw,5rem)]">
          <span
            className="rise-in block"
            style={delay(0.25)}
          >
            SANDESH
          </span>
          <span
            className="rise-in grad block"
            style={delay(0.38)}
          >
            BAJGAI<span className="text-cyan">.</span>
          </span>
        </h1>

        <div
          className="rise-in mt-7"
          style={delay(0.58)}
        >
          <RotatingRole />
        </div>

        <p
          className="rise-in mt-6 max-w-2xl font-display text-xl leading-snug text-white/90 sm:text-2xl"
          style={delay(0.68)}
        >
          I explore how digital systems work — then build things to understand them better.
        </p>

        <p
          className="rise-in mt-5 max-w-xl text-sm leading-7 text-mist sm:text-base"
          style={delay(0.82)}
        >
          I’m a Computer Science student from Itahari, Nepal, focused on both cybersecurity and software development, supported by growing networking fundamentals. I learn through practical projects, controlled labs and honest documentation of what I’ve actually built.
        </p>

        <div
          className="rise-in relative z-30 mt-8 max-w-xl"
          style={delay(0.92)}
        >
          <CommandPalette />
          <p className="mt-2 pl-1 text-[10px] tracking-wide text-mist/65">
            Explore the portfolio by topic
            <span className="hidden [@media(hover:hover)]:inline"> <span className="text-white/30">·</span> Ctrl K</span>
          </p>
        </div>

        <div
          className="rise-in mt-5 flex flex-wrap gap-3"
          style={delay(1)}
        >
          <Magnetic>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-volt to-violet px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_35px_-18px_#3b82ff]"
            >
              Explore projects <ArrowDown size={16} />
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href="#about"
              className="glass inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold hover:border-cyan/50"
            >
              My story <Compass size={16} />
            </a>
          </Magnetic>
        </div>

        <div
          className="rise-in mt-12 grid max-w-xl grid-cols-2 gap-4 sm:grid-cols-3"
          style={delay(1.1)}
        >
          <div className="hero-metric">
            <span>HACKATHON</span>
            <strong>1st event · 3rd place</strong>
          </div>
          <div className="hero-metric">
            <span>COMPETITION</span>
            <strong>Skill Hunt · 1st place</strong>
          </div>
          <div className="hero-metric col-span-2 sm:col-span-1">
            <span>CURRENT FOCUS</span>
            <strong>Cybersecurity + software</strong>
          </div>
        </div>
      </div>

      <div className="relative mx-auto h-[390px] w-full max-w-[520px] sm:h-[540px] lg:h-[660px]">
        <div className="hero-photo-glow absolute inset-[8%] rounded-[2rem] blur-3xl" />
        <div className="absolute inset-0 grid place-items-center">
          <div
            className={`relative aspect-[3/4] h-[88%] max-w-full overflow-hidden rounded-[1.6rem] border border-white/20 shadow-2xl transition-opacity duration-500 ${
              sceneReady ? "opacity-0" : "opacity-100"
            }`}
          >
            <Image
              src={PORTRAIT_SRC}
              alt="Portrait of Sandesh Bajgai"
              fill
              priority
              sizes="(min-width:1024px) 480px, 80vw"
              className="object-cover"
            />
          </div>
        </div>
        {webgl && (
          <div className="absolute inset-0">
            <Scene onReady={handleSceneReady} />
            <span className="sr-only">Interactive 3D portrait scene of Sandesh Bajgai</span>
          </div>
        )}
        <div className="hero-float-label hero-float-label-one" aria-hidden="true">
          CYBERSECURITY <span>01</span>
        </div>
        <div className="hero-float-label hero-float-label-two" aria-hidden="true">
          NETWORKING <span>02</span>
        </div>
        <div className="hero-float-label hero-float-label-three" aria-hidden="true">
          BUILD / LEARN <span>03</span>
        </div>
        <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
        <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
        <a
          href="https://github.com/bajgaisandesh8-gif"
          target="_blank"
          rel="noreferrer"
          className="hero-float-card glass absolute bottom-[8%] left-0 flex items-center gap-3 rounded-2xl px-4 py-3 text-sm shadow-xl"
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/10 font-display font-bold">GH</span>
          <span>
            <strong className="block text-white">Open source</strong>
            <small className="text-mist">Explore my GitHub</small>
          </span>
          <ArrowUpRight size={15} className="text-cyan" />
        </a>
      </div>

      <a
        href="#topology"
        aria-label="Scroll to capability map"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-3 text-[10px] tracking-[.22em] text-mist md:flex"
      >
        SCROLL TO EXPLORE <span className="h-px w-12 bg-gradient-to-r from-cyan to-transparent" />
      </a>
    </section>
  );
}
