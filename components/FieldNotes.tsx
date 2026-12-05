"use client";

import { useState } from "react";
import { Activity, Network, ShieldCheck, Terminal } from "lucide-react";
import { Pending, Section } from "./ui";

type Note = {
  id: string; area: "networking" | "security" | "build"; type: string; title: string; status: string;
  icon: typeof Network; summary: string; evidence: string[]; takeaway: string;
  /** Add when known: date of the lab, and a repo / write-up / screenshot link. */
  date?: string; link?: { href: string; label: string };
};

const notes: Note[] = [
  {
    id: "host-only", area: "networking", type: "Networking lab", title: "Host-only networking: Windows ↔ Kali", status: "Practised", icon: Network,
    summary: "Configured a private VMware host-only network and verified two-way connectivity between the Windows host and a Kali Linux virtual machine.",
    evidence: ["VMware Workstation", "Host-only VMnet", "ICMP connectivity checks"],
    takeaway: "Good groundwork for virtual network adapters, private addressing and fixing connectivity problems.",
  },
  {
    id: "responsible-testing", area: "security", type: "Security practice", title: "Learning security testing responsibly", status: "In progress", icon: ShieldCheck,
    summary: "Building a repeatable approach to authorised web security reviews: define scope, observe behaviour, record evidence and communicate findings.",
    evidence: ["Permission-first scope", "Controlled test environments", "Clear findings and reporting"],
    takeaway: "A finding is only useful when it is reproducible, properly scoped and explained without overstating its impact.",
  },
  {
    id: "wireshark", area: "networking", type: "Packet analysis", title: "Getting familiar with Wireshark", status: "Learning", icon: Activity,
    summary: "Studying how network traffic can be observed and interpreted, starting with core networking concepts and guided packet-analysis exercises.",
    evidence: ["Wireshark basics", "TCP/IP concepts", "DNS and network traffic"],
    takeaway: "The goal is to understand what the traffic means, not to collect screenshots or memorise filters.",
  },
  {
    id: "socialshield", area: "build", type: "Project build", title: "SocialShield: phishing-awareness demo", status: "Educational demo", icon: Terminal,
    summary: "Developing a social-media-inspired awareness simulation that shows how suspicious flows can appear. It is not a real social platform.",
    evidence: ["Flask", "SQLite", "JavaScript", "Anonymous interaction events"],
    takeaway: "Designed not to collect or store real passwords. Its purpose is awareness and safe learning.",
    link: { href: "#project-socialshield", label: "See the project" },
  },
];

const filters = [
  { id: "all", label: "All notes" },
  { id: "networking", label: "Networking" },
  { id: "security", label: "Security" },
  { id: "build", label: "Building" },
] as const;

export default function FieldNotes() {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const visible = notes.filter((note) => filter === "all" || note.area === filter);

  return (
    <Section id="field-notes" index="06" label="Lab notes" title="Learning in the lab"
      intro="Short notes from lab work and things I'm still learning. They're study notes, not claims of expertise.">
      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter notes">
        {filters.map((item) => (
          <button key={item.id} type="button" onClick={() => setFilter(item.id)} aria-pressed={filter === item.id}
            className={`label min-h-10 rounded-full border px-4 transition-colors duration-200 ${
              filter === item.id ? "border-accent/60 bg-accent-soft text-accent-ink" : "border-line text-mist hover:border-line-strong hover:text-ink"
            }`}>
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {visible.map((note) => {
          const Icon = note.icon;
          return (
            <article key={note.id} className="card card-hover flex flex-col p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <span className="grid h-10 w-10 place-items-center rounded-lg border border-line bg-raised text-accent-ink"><Icon size={18} aria-hidden="true" /></span>
                <span className="chip label">{note.status}</span>
              </div>
              <p className="label mt-6 text-faint">{note.type}{note.date ? ` · ${note.date}` : ""}</p>
              <h3 className="mt-2 font-display text-xl font-semibold">{note.title}</h3>
              <p className="mt-3 text-sm leading-7 text-mist">{note.summary}</p>
              <ul className="mt-5 flex flex-wrap gap-1.5">{note.evidence.map((tag) => <li key={tag} className="tag">{tag}</li>)}</ul>
              <div className="mt-5 border-t border-line pt-4">
                <p className="label text-faint">Takeaway</p>
                <p className="mt-2 text-sm leading-6 text-ink/85">{note.takeaway}</p>
              </div>
              {note.link && (
                <a href={note.link.href} className="label mt-auto inline-flex min-h-11 items-center pt-4 text-accent-ink transition-colors duration-200 hover:text-ink">{note.link.label} →</a>
              )}
            </article>
          );
        })}
      </div>
      <Pending className="mt-5" items={["Dates for each lab note", "Screenshots, write-ups or repository links where they exist"]} />
    </Section>
  );
}
