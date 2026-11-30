"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
const links = [["top", "Home"], ["about", "About"], ["skills", "Skills"], ["projects", "Projects"], ["journey", "Journey"], ["achievements", "Achievements"], ["contact", "Contact"]];
export default function Nav() {
  const [open, setOpen] = useState(false), [active, setActive] = useState("top");
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    links.forEach(([id]) => { const el = document.getElementById(id); el && io.observe(el); });
    return () => io.disconnect();
  }, []);
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3">
      <nav aria-label="Primary" className="glass mx-auto flex max-w-5xl items-center justify-between rounded-full px-5 py-2.5">
        <a href="#top" className="font-display text-lg font-bold">SB<span className="grad">.</span></a>
        <ul className="hidden gap-1 text-sm md:flex">
          {links.map(([id, l]) => <li key={id}><a href={`#${id}`} aria-current={active === id ? "true" : undefined} className="relative block rounded-full px-3.5 py-1.5 text-mist transition hover:text-white aria-[current=true]:text-white">
            {active === id && <motion.span layoutId="pill" className="absolute inset-0 -z-10 rounded-full bg-white/10" />}{l}</a></li>)}
        </ul>
        <button className="md:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </nav>
      <AnimatePresence>{open && <motion.ul initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="glass mx-auto mt-2 max-w-5xl space-y-1 rounded-2xl p-3 md:hidden">
        {links.map(([id, l]) => <li key={id}><a onClick={() => setOpen(false)} className={`block rounded-lg px-3 py-2.5 ${active === id ? "bg-white/10 text-white" : "text-mist"}`} href={`#${id}`}>{l}</a></li>)}
      </motion.ul>}</AnimatePresence>
    </header>
  );
}
