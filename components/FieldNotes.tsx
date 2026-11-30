"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Activity, Network, ShieldCheck, Terminal, ArrowUpRight } from "lucide-react";

const entries = [
  {
    id: "networking",
    type: "NETWORKING LAB",
    title: "Host-only networking: Windows ↔ Kali",
    status: "Practised",
    icon: Network,
    summary: "Configured a private VMware host-only network and verified two-way connectivity between the Windows host and Kali Linux virtual machine.",
    evidence: ["VMware Workstation", "Host-only VMnet", "ICMP connectivity checks"],
    takeaway: "A useful foundation for understanding virtual network adapters, private addressing and troubleshooting connectivity.",
  },
  {
    id: "security",
    type: "SECURITY PRACTICE",
    title: "Learning security testing responsibly",
    status: "In progress",
    icon: ShieldCheck,
    summary: "Building a repeatable approach to authorised web security reviews: define scope, observe behaviour, record evidence and communicate findings.",
    evidence: ["Permission-first scope", "Controlled test environments", "Clear findings and reporting"],
    takeaway: "A finding is only useful when it is reproducible, properly scoped and explained without overstating its impact.",
  },
  {
    id: "traffic",
    type: "PACKET ANALYSIS",
    title: "Getting familiar with Wireshark",
    status: "Learning",
    icon: Activity,
    summary: "Studying how network traffic can be observed and interpreted, starting with core networking concepts and guided packet-analysis exercises.",
    evidence: ["Wireshark basics", "TCP/IP concepts", "DNS and network traffic"],
    takeaway: "The goal is to understand what the traffic means, not simply collect screenshots or memorise filters.",
  },
  {
    id: "build",
    type: "PROJECT BUILD",
    title: "SocialShield: phishing-awareness demo",
    status: "Educational demo",
    icon: Terminal,
    summary: "Developing a social-media-inspired awareness simulation designed to teach users how suspicious flows can appear. It is not a real social platform.",
    evidence: ["Flask", "SQLite", "JavaScript", "Anonymous interaction events"],
    takeaway: "The demo is designed not to collect or store real passwords. Its purpose is awareness and safe learning.",
  },
];

const filters = [
  { id: "all", label: "All notes" },
  { id: "networking", label: "Networking" },
  { id: "security", label: "Security" },
  { id: "build", label: "Building" },
];

export default function FieldNotes() {
  const [filter, setFilter] = useState("all");
  const visible = entries.filter((entry) => filter === "all" || entry.id === filter || (filter === "build" && entry.id === "build") || (filter === "security" && entry.id === "traffic"));
  return (
    <section id="field-notes" className="mx-auto max-w-6xl px-5 py-24">
      <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6 }} className="mb-10 max-w-2xl">
        <p className="mb-3 text-[10px] font-bold tracking-[.22em] text-mint">FIELD NOTES / PRACTICE LOG</p>
        <h2 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">Learning in the lab.</h2>
        <p className="mt-4 leading-7 text-mist">A small, honest record of practical work and concepts I’m exploring. These are learning notes, not claims of professional expertise.</p>
      </motion.div>
      <div className="mb-6 flex flex-wrap gap-2" aria-label="Filter field notes">
        {filters.map((item) => (
          <button key={item.id} type="button" onClick={() => setFilter(item.id)} aria-pressed={filter === item.id} className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${filter === item.id ? "border-mint/50 bg-mint/10 text-mint" : "border-white/10 text-mist hover:border-white/25 hover:text-white"}`}>
            {item.label}
          </button>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {visible.map((entry, index) => {
          const Icon = entry.icon;
          return (
            <motion.article key={entry.id} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: index * 0.04 }} className="field-note-card">
              <div className="flex items-start justify-between gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-mint/20 bg-mint/[.06] text-mint"><Icon size={19} /></span>
                <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] text-mist">{entry.status}</span>
              </div>
              <p className="mt-6 text-[10px] font-bold tracking-[.2em] text-mint/80">{entry.type}</p>
              <h3 className="mt-2 font-display text-xl font-bold text-white">{entry.title}</h3>
              <p className="mt-3 text-sm leading-7 text-mist">{entry.summary}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {entry.evidence.map((tag) => <li key={tag} className="rounded-md border border-white/[.08] bg-white/[.03] px-2.5 py-1 text-[11px] text-white/75">{tag}</li>)}
              </ul>
              <div className="mt-5 border-t border-white/[.08] pt-4">
                <p className="text-[10px] font-bold tracking-[.16em] text-white/45">WHAT I’M TAKING AWAY</p>
                <p className="mt-2 text-sm leading-6 text-white/75">{entry.takeaway}</p>
              </div>
            </motion.article>
          );
        })}
      </div>
      <p className="mt-5 text-xs leading-6 text-mist/60">I’ll add dates, screenshots and repository links as individual lab notes become documented and shareable.</p>
    </section>
  );
}
