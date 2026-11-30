"use client";
import { useRef } from "react";
export default function Magnetic({ children }: { children: React.ReactNode }) {
  const r = useRef<HTMLSpanElement>(null);
  const move = (e: React.MouseEvent) => { const el = r.current; if (!el) return; const b = el.getBoundingClientRect();
    el.style.transform = `translate(${(e.clientX - b.left - b.width / 2) * 0.25}px,${(e.clientY - b.top - b.height / 2) * 0.35}px)`; };
  return <span ref={r} onMouseMove={move} onMouseLeave={() => r.current && (r.current.style.transform = "")} className="inline-block transition-transform duration-200 ease-out">{children}</span>;
}
