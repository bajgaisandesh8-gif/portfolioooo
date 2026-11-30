"use client";
import { useEffect, useRef } from "react";
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null), ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    document.documentElement.classList.add("has-cursor");
    let x = 0, y = 0, rx = 0, ry = 0, raf = 0, big = false;
    const move = (e: MouseEvent) => { x = e.clientX; y = e.clientY; big = !!(e.target as HTMLElement).closest("a,button,[data-hover]"); };
    const loop = () => {
      rx += (x - rx) * 0.16; ry += (y - ry) * 0.16;
      if (dot.current) dot.current.style.transform = `translate(${x - 3}px,${y - 3}px)`;
      if (ring.current) ring.current.style.transform = `translate(${rx - 18}px,${ry - 18}px) scale(${big ? 1.7 : 1})`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", move); loop();
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); document.documentElement.classList.remove("has-cursor"); };
  }, []);
  return (<div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[90] hidden [@media(hover:hover)]:block">
    <div ref={dot} className="fixed h-1.5 w-1.5 rounded-full bg-cyan" />
    <div ref={ring} className="fixed h-9 w-9 rounded-full border border-volt/70 transition-[scale] duration-200 mix-blend-screen" />
  </div>);
}
