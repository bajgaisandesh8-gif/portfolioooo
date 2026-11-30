"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, Compass } from "lucide-react";
import { useEffect, useState } from "react";
import Magnetic from "./Magnetic";
const Scene = dynamic(() => import("./Scene"), { ssr: false });
const words = ["Curiosity Builds.", "Code Creates.", "Security Protects."];
export default function Hero() {
  const [webgl, setWebgl] = useState(false);
  useEffect(() => {
    const ok = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    try { const c = document.createElement("canvas"); setWebgl(ok && !!(c.getContext("webgl2") || c.getContext("webgl"))); } catch { setWebgl(false); }
  }, []);
  return (
    <section id="top" className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-4 px-5 pb-20 pt-28 md:grid-cols-[1.05fr_1fr]">
      <div className="relative z-10">
        <h1 className="font-display text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
          {["SANDESH", "BAJGAI"].map((w, i) => (
            <span key={w} className="block overflow-hidden pb-1"><motion.span className={`block ${i ? "grad" : ""}`} initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 2.2 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}>{w}</motion.span></span>))}
        </h1>
        <p className="mt-6 font-display text-xl leading-snug text-white/90 sm:text-2xl">
          {words.map((w, i) => <motion.span key={w} className="block" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2.8 + i * 0.25 }}>{w}</motion.span>)}
        </p>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.6 }} className="mt-4 text-mist">Cybersecurity Enthusiast / Developer / Technology Explorer</motion.p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.8 }} className="mt-9 flex flex-wrap gap-4">
          <Magnetic><a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-volt to-violet px-6 py-3 font-semibold text-white">Explore My Work <ArrowDown size={18} /></a></Magnetic>
          <Magnetic><a href="#journey" className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold hover:border-cyan/60"><Compass size={18} /> Discover My Journey</a></Magnetic>
        </motion.div>
      </div>
      <div className="relative h-[440px] w-full sm:h-[540px] md:h-[640px]">
        {!webgl && <div className="absolute inset-0 grid place-items-center"><div className="relative aspect-[3/4] h-[88%] overflow-hidden rounded-2xl border border-white/20"><Image src="/sandesh.jpg" alt="Portrait of Sandesh Bajgai at night" fill priority sizes="(min-width:768px) 400px, 70vw" className="object-cover" /></div></div>}
        {webgl && <><Scene /><span className="sr-only">Portrait of Sandesh Bajgai in an interactive 3D scene</span></>}
      </div>
      <a href="#about" aria-label="Scroll to About" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-mist md:flex">Scroll<span className="relative h-10 w-px overflow-hidden bg-white/10"><i className="absolute inset-x-0 h-4 animate-[scan_1.6s_linear_infinite] bg-cyan" /></span></a>
    </section>
  );
}
