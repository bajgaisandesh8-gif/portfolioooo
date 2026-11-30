"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
const links = [["top","Home"],["topology","Map"],["about","About"],["skills","Skills"],["field-notes","Field notes"],["projects","Projects"],["journey","Journey"],["achievements","Wins"],["contact","Contact"]];
export default function Nav() {
  const [open,setOpen]=useState(false),[active,setActive]=useState("top");
  useEffect(()=>{
    const io=new IntersectionObserver((entries)=>entries.forEach((e)=>e.isIntersecting&&setActive(e.target.id)),{rootMargin:"-42% 0px -52% 0px"});
    links.forEach(([id])=>{const el=document.getElementById(id);if(el)io.observe(el);});
    return()=>io.disconnect();
  },[]);
  return <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
    <nav aria-label="Primary" className="glass mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2.5 sm:px-5">
      <a href="#top" className="font-display text-lg font-extrabold tracking-tight"><span className="text-white">{"<"}</span>SB<span className="grad">/</span><span className="text-white">{">"}</span></a>
      <ul className="hidden items-center gap-0.5 text-[12px] xl:flex">{links.map(([id,label])=><li key={id}><a href={`#${id}`} aria-current={active===id?"page":undefined} className="relative block rounded-full px-2.5 py-2 text-mist transition hover:text-white aria-[current=page]:text-white">{active===id&&<motion.span layoutId="nav-active" className="absolute inset-0 -z-10 rounded-full bg-white/10"/>}{label}</a></li>)}</ul>
      <button className="grid h-10 w-10 place-items-center rounded-full border border-white/10 xl:hidden" aria-label={open?"Close menu":"Open menu"} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X size={19}/>:<Menu size={19}/>}</button>
    </nav>
    <AnimatePresence>{open&&<motion.ul initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} className="glass mx-auto mt-2 max-w-6xl space-y-1 rounded-2xl p-3 xl:hidden">{links.map(([id,label])=><li key={id}><a onClick={()=>setOpen(false)} className={`block rounded-xl px-4 py-3 text-sm ${active===id?"bg-white/10 text-white":"text-mist"}`} href={`#${id}`}>{label}</a></li>)}</motion.ul>}</AnimatePresence>
  </header>;
}
