"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Briefcase, Check, Github, Instagram, Linkedin, Mail, Send, Trophy } from "lucide-react";
import {
  achievements, capabilityNodes, experience, journey, journeyPending, profile, projects,
  skillLevels, skills, skillsPending, story,
  type Photo, type Project, type SkillLevel,
} from "@/lib/data";
import { showPending } from "@/lib/site";
import { Pending, Section, delay } from "./ui";

const pad = (n: number) => String(n).padStart(2, "0");

/* ==================================================================== Work */

function StatusChip({ status }: { status: Project["status"] }) {
  const tone = status.tone === "award" ? "chip-award" : status.tone === "live" ? "chip-live" : status.tone === "active" ? "chip-active" : "";
  return (
    <span className={`chip label ${tone}`}>
      {status.tone === "award" ? <Trophy size={12} aria-hidden="true" /> : <span className="chip-dot" aria-hidden="true" />}
      {status.label}
    </span>
  );
}

/** Real photos for a featured project: one 16:9 frame plus thumbnails to switch between them. */
function PhotoPanel({ photos, label }: { photos: Photo[]; label?: string }) {
  const [shown, setShown] = useState(0);
  const photo = photos[shown];
  return (
    // Photos keep their true 16:9 shape; on large screens the frame stays pinned while the text scrolls.
    <figure className="border-b border-line lg:sticky lg:top-20 lg:self-start lg:border-b-0">
      <div className="relative aspect-video overflow-hidden bg-black">
        <AnimatePresence initial={false}>
          <motion.div key={photo.src} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <Image src={photo.src} alt={photo.alt} fill sizes="(min-width:1024px) 600px, (min-width:768px) 90vw, 100vw" className="object-cover" />
          </motion.div>
        </AnimatePresence>
      </div>
      <figcaption className="flex items-center justify-between gap-4 px-5 py-4">
        <span className="min-w-0">
          {label && <span className="label block text-award">{label}</span>}
          <span className="mt-1 block text-sm text-mist">{photo.caption}</span>
        </span>
        {photos.length > 1 && (
          <span className="flex shrink-0 gap-2">
            {photos.map((item, index) => (
              <button key={item.src} type="button" onClick={() => setShown(index)} aria-pressed={shown === index}
                aria-label={`Show photo ${index + 1}: ${item.caption}`}
                className={`relative h-11 w-[4.5rem] overflow-hidden rounded-md border-2 transition-[border-color,opacity] duration-200 ${shown === index ? "border-accent" : "border-line-strong opacity-60 hover:opacity-100"}`}>
                <Image src={item.src} alt="" fill sizes="72px" className="object-cover" />
              </button>
            ))}
          </span>
        )}
      </figcaption>
    </figure>
  );
}

function ProjectCard({ p, index }: { p: Project; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const photos = p.photos ?? [];
  const featured = Boolean(p.featured && photos.length);
  const preview = featured ? 4 : 2;
  const shown = expanded ? p.highlights : p.highlights.slice(0, preview);

  return (
    <article id={`project-${p.id}`} data-reveal
      className={`card card-hover overflow-clip ${featured ? "md:col-span-2 lg:grid lg:grid-cols-[1.1fr_1fr]" : ""}`}>
      {featured && <PhotoPanel photos={photos} label={p.result} />}
      <div className={`flex h-full flex-col p-6 sm:p-7 ${featured ? "lg:border-l lg:border-line lg:p-9" : ""}`}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <p className="label min-w-0 text-faint"><span className="text-accent-ink">{pad(index + 1)}</span> / {p.category}</p>
          <StatusChip status={p.status} />
        </div>
        <h3 className={`mt-4 font-display font-semibold tracking-[-0.02em] ${featured ? "text-3xl" : "text-2xl"}`}>{p.title}</h3>
        <p className="mt-3 text-[15px] leading-7 text-mist">{p.summary}</p>

        {shown.length > 0 && (
          <ul className="mt-4 space-y-2 text-sm leading-6 text-mist">
            {shown.map((item) => (
              <li key={item} className="flex gap-3"><span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />{item}</li>
            ))}
          </ul>
        )}
        {p.highlights.length > preview && (
          <button type="button" onClick={() => setExpanded((v) => !v)} aria-expanded={expanded}
            className="label mt-3 inline-flex min-h-11 items-center self-start text-accent-ink transition-colors duration-200 hover:text-ink">
            {expanded ? "Show less" : `Show all ${p.highlights.length} details`}
          </button>
        )}

        {p.role && <p className="mt-4 text-sm text-mist"><span className="label mr-2 text-faint">Role</span>{p.role}</p>}
        {p.tech.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
            {p.tech.map((t) => <li key={t} className="tag">{t}</li>)}
          </ul>
        )}
        <Pending items={p.pending} className="mt-5" />

        {(p.live || p.github) && (
          <div className="mt-auto flex flex-wrap gap-x-6 pt-5 text-sm">
            {p.live && (
              <a href={p.live} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1.5 font-medium text-accent-ink transition-colors duration-200 hover:text-ink">
                Live demo <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
            {p.github && (
              <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1.5 text-ink/90 transition-colors duration-200 hover:text-accent-ink">
                <Github size={15} aria-hidden="true" /> Source code
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <Section id="projects" index="01" label="Work" title="Selected work"
      intro="Projects at different stages. Each card says plainly whether it's live, in development, a demo or still on paper.">
      <div className="grid items-start gap-5 md:grid-cols-2">
        {projects.map((p, i) => <ProjectCard key={p.id} p={p} index={i} />)}
      </div>
    </Section>
  );
}

/* ============================================================== Experience */

export function Experience() {
  return (
    <Section id="experience" index="02" label="Experience" title="Experience & recognition"
      intro="Work outside the classroom, and the competitions I've placed in, with the projects behind them.">
      <div className="grid items-start gap-5 lg:grid-cols-[1.1fr_1fr]">
        {experience.map((job) => {
          const fields = ([["Role", job.role], ["Department", job.department], ["Dates", job.dates], ["Duration", job.duration]] as const)
            .filter(([, value]) => value || showPending);
          return (
            <article key={job.id} data-reveal className="card p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="label text-faint">{job.kind}</p>
                  <h3 className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em]">{job.org}</h3>
                </div>
                <span className="chip label chip-active"><Briefcase size={12} aria-hidden="true" /> {job.duration}</span>
              </div>
              <dl className={`mt-6 grid gap-px overflow-hidden rounded-xl border border-line bg-line ${fields.length > 1 ? "sm:grid-cols-2" : ""}`}>
                {fields.map(([key, value]) => (
                  <div key={key} className="bg-surface px-4 py-3">
                    <dt className="label text-faint">{key}</dt>
                    <dd className={`mt-1 text-sm ${value ? "text-ink" : "italic text-award/80"}`}>{value ?? "To be confirmed"}</dd>
                  </div>
                ))}
              </dl>
              {job.responsibilities.length > 0 && (
                <ul className="mt-6 space-y-2 text-sm leading-6 text-mist">
                  {job.responsibilities.map((r) => <li key={r} className="flex gap-3"><span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-accent" />{r}</li>)}
                </ul>
              )}
              {job.skills.length > 0 && (
                <ul className="mt-5 flex flex-wrap gap-1.5">{job.skills.map((s) => <li key={s} className="tag">{s}</li>)}</ul>
              )}
              <Pending items={job.pending} className="mt-6" />
            </article>
          );
        })}

        <div id="achievements">
          <p className="label text-faint">Recognition</p>
          <ul className="mt-3 space-y-4">
            {achievements.map((a, i) => (
              <li key={a.id} data-reveal style={delay(i * 0.06)}>
                <a href={a.projectId === "achievements" ? "#achievements" : `#project-${a.projectId}`} className="card card-hover grid grid-cols-[104px_1fr] items-center gap-4 p-3 pr-4 sm:grid-cols-[150px_1fr]">
                  <span className="relative block aspect-video overflow-hidden rounded-lg">
                    <Image src={a.photo.src} alt={a.photo.alt} fill sizes="150px" className="object-cover" />
                  </span>
                  <span className="min-w-0">
                    <span className="chip label chip-award"><Trophy size={12} aria-hidden="true" />{a.place}</span>
                    <span className="mt-2 block font-display text-lg font-semibold leading-tight">{a.event}</span>
                    <span className="mt-0.5 block text-sm text-mist">{a.detail}{a.when ? ` · ${a.when}` : ""}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <Pending className="mt-4" items={achievements.flatMap((a) => (a.pending ?? []).map((p) => `${a.event}: ${p}`))} />
        </div>
      </div>
    </Section>
  );
}

/* =================================================================== About */

export function About() {
  return (
    <Section id="about" index="03" label="About" title="Curiosity, with a direction"
      intro={`I'm in Grade 12 Science, studying Computer Science at ${profile.college} in ${profile.location}. Cybersecurity is where I'm heading; networking and building software are how I'm getting there.`}>
      <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {story.map((s, i) => (
          <li key={s.k} data-reveal style={delay((i % 3) * 0.06)} className="bg-surface p-6 sm:p-7">
            <p className="label text-accent-ink">{pad(i + 1)}</p>
            <h3 className="mt-3 font-display text-lg font-semibold">{s.k}</h3>
            <p className="mt-2 text-sm leading-6 text-mist">{s.t}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ================================================================== Skills */

const levelStyle: Record<SkillLevel, string> = {
  used: "text-accent-ink",
  lab: "text-ink",
  learning: "text-mist",
  exploring: "text-faint",
};

export function Skills() {
  return (
    <Section id="skills" index="04" label="Skills" title="What I work with"
      intro="Grouped by area. Instead of percentages, each skill says how I've used it and where to find it on this page.">
      <ul className="mb-6 flex flex-wrap gap-2" aria-label="Levels">
        {(Object.keys(skillLevels) as SkillLevel[]).map((level) => (
          <li key={level} className={`chip label ${levelStyle[level]}`}><span className="chip-dot" aria-hidden="true" />{skillLevels[level]}</li>
        ))}
      </ul>
      <div className="grid gap-5 lg:grid-cols-2">
        {skills.map((group, i) => (
          <div key={group.group} data-reveal style={delay((i % 2) * 0.06)} className="card p-6 sm:p-7">
            <h3 className="font-display text-lg font-semibold">{group.group}</h3>
            <ul className="mt-3 divide-y divide-line">
              {group.items.map((item) => (
                <li key={item.name} className="flex items-start justify-between gap-4 py-3">
                  <span className="min-w-0">
                    <span className="block text-sm font-medium text-ink">{item.name}</span>
                    <span className="mt-0.5 block text-[13px] leading-5 text-faint">{item.note}</span>
                  </span>
                  <span className={`label flex shrink-0 items-center gap-1.5 pt-0.5 ${levelStyle[item.level]}`}>
                    <span className="chip-dot" aria-hidden="true" />{skillLevels[item.level]}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <Pending items={skillsPending} className="mt-5" />
    </Section>
  );
}

/* ========================================================== Capability map */

export function Topology() {
  const [active, setActive] = useState("networking");
  const detailRef = useRef<HTMLDivElement>(null);
  const activeIndex = Math.max(0, capabilityNodes.findIndex((node) => node.id === active));
  const selected = capabilityNodes[activeIndex];
  const nodePositions = [
    { x: 400, y: 52 }, { x: 654, y: 165 }, { x: 654, y: 395 },
    { x: 400, y: 508 }, { x: 146, y: 395 }, { x: 146, y: 165 },
  ];
  const edge = (point: { x: number; y: number }) => {
    const cx = 400, cy = 280;
    const mx = (cx + point.x) / 2 + (point.x - cx) * 0.08;
    const my = (cy + point.y) / 2 + (point.y - cy) * 0.08;
    return `M ${cx} ${cy} Q ${mx} ${my} ${point.x} ${point.y}`;
  };

  function select(id: string) {
    setActive(id);
    // Below lg the details sit under the map: bring them into view so the tap visibly does something.
    if (window.matchMedia("(min-width: 1024px)").matches) return;
    requestAnimationFrame(() => {
      const box = detailRef.current?.getBoundingClientRect();
      if (box && (box.bottom > window.innerHeight || box.top < 80)) {
        const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        detailRef.current?.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "nearest" });
      }
    });
  }

  return (
    <Section id="topology" index="05" label="Map" title="How the pieces connect"
      intro="How the areas I work on connect. Pick one to read more.">
      <div data-reveal className="card p-5 sm:p-8">
        <div className="topology-layout">
          <div className="topology-stage">
            <svg className="topology-lines" viewBox="0 0 800 560" preserveAspectRatio="none" aria-hidden="true">
              {nodePositions.map((point, index) => (
                <path key={capabilityNodes[index].id} d={edge(point)} className={index === activeIndex ? "topology-edge is-active" : "topology-edge"} />
              ))}
            </svg>
            <div className="topology-center" aria-hidden="true"><span>SB</span><strong>SANDESH</strong><small>LEARNING NODE</small></div>
            {capabilityNodes.map((node, index) => (
              <button key={node.id} type="button" onClick={() => select(node.id)} aria-pressed={active === node.id} aria-controls="topology-detail"
                className={`topology-node topology-node-${index} ${active === node.id ? "is-active" : ""}`}>
                <span className="topology-node-dot" aria-hidden="true" />
                <strong>{node.label}</strong>
                <small>{node.sub}</small>
              </button>
            ))}
          </div>
          <div ref={detailRef} id="topology-detail" className="topology-detail" aria-live="polite">
            <motion.div key={selected.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
              <p className="label text-accent-ink">Area {pad(activeIndex + 1)} / {pad(capabilityNodes.length)}</p>
              <h3 className="mt-3 font-display text-2xl font-semibold">{selected.label.charAt(0) + selected.label.slice(1).toLowerCase()}</h3>
              <p className="label mt-1 text-faint">{selected.sub}</p>
              <p className="mt-4 text-sm leading-7 text-mist">{selected.detail}</p>
              <a href={selected.id === "projects" ? "#projects" : selected.id === "learning" ? "#journey" : "#skills"}
                className="label mt-4 inline-flex min-h-11 items-center gap-1 text-accent-ink transition-colors duration-200 hover:text-ink">
                Explore <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </motion.div>
          </div>
        </div>
        <p className="mt-4 text-xs text-faint">A personal learning map, not a proficiency score.</p>
      </div>
    </Section>
  );
}

/* ================================================================= Journey */

export function Journey() {
  return (
    <Section id="journey" index="08" label="Journey" title="How I got here"
      intro="What I've done so far, roughly in order.">
      <div className="grid gap-10 lg:grid-cols-[1fr_.6fr]">
        <ol className="relative ml-2 border-l border-line pl-7 sm:pl-9">
          {journey.map((step, i) => (
            <li key={step.title} data-reveal className="relative pb-9 last:pb-0">
              <span className="absolute -left-[34px] top-1 h-3 w-3 rounded-full border-2 border-accent bg-bg sm:-left-[42px]" aria-hidden="true" />
              <p className="label text-faint">{step.when ?? (showPending ? "Date to confirm" : pad(i + 1))}</p>
              <h3 className="mt-1.5 font-display text-lg font-semibold">{step.title}</h3>
              <p className="mt-1 max-w-2xl text-sm leading-6 text-mist">{step.note}</p>
            </li>
          ))}
        </ol>
        <Pending items={journeyPending} className="self-start" />
      </div>
    </Section>
  );
}

/* ============================================================== Principles */

const principles = [
  { theme: "Infrastructure", quote: "You only notice the network when it breaks. I want to understand it before that happens." },
  { theme: "Cybersecurity", quote: "Security isn't something you bolt on at the end. You ask about it before every decision that matters." },
  { theme: "Engineering", quote: "Build it, test it, then write down what happened, including the parts that failed." },
  { theme: "Mindset", quote: "I'd rather understand one system properly than collect a hundred tools I can't explain." },
];

export function Principles() {
  return (
    <Section id="field-words" index="09" label="Principles" title="Ideas I build by">
      <ol className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
        {principles.map((item, i) => (
          <li key={item.theme} data-reveal style={delay((i % 2) * 0.06)} className="bg-surface p-6 sm:p-8">
            <p className="label text-accent-ink">{pad(i + 1)} · {item.theme}</p>
            <blockquote className="mt-4 font-display text-xl leading-snug text-ink sm:text-[1.4rem]">{item.quote}</blockquote>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* ================================================================= Contact */

const socials = [["github", Github, "GitHub"], ["linkedin", Linkedin, "LinkedIn"], ["instagram", Instagram, "Instagram"]] as const;

export function Contact() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error" | "fallback">("idle");
  const [msg, setMsg] = useState("");
  const openedAt = useRef(0);
  useEffect(() => { openedAt.current = Date.now(); }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // elapsedMs lets the server ignore instant bot submissions (see app/api/contact/route.ts).
        body: JSON.stringify({ ...data, elapsedMs: Date.now() - openedAt.current }),
      });
      if (res.ok) { setState("sent"); form.reset(); return; }
      const json = await res.json().catch(() => ({}));
      if (res.status === 503 && profile.email) {
        window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(data.subject || "Portfolio message from " + data.name)}&body=${encodeURIComponent(data.message + "\n\n" + data.name + " <" + data.email + ">")}`;
        setState("fallback");
        return;
      }
      setMsg(json.error || "Something went wrong. Please try again, or email me directly.");
      setState("error");
    } catch {
      setMsg("Network error. Check your connection and try again.");
      setState("error");
    }
  }

  const field = "mt-2 w-full rounded-lg border border-line bg-bg px-3.5 py-3 font-body text-[15px] font-normal normal-case tracking-normal text-ink outline-none transition-colors duration-200 placeholder:text-faint hover:border-line-strong focus:border-accent";
  const activeSocials = socials.filter(([key]) => profile.links[key]);

  return (
    <Section id="contact" index="10" label="Contact" title="Let's talk"
      intro="Questions about a project, an internship, or something you saw here? Send me a message.">
      <div className="grid items-start gap-5 lg:grid-cols-[.8fr_1.2fr]">
        <div data-reveal className="space-y-3">
          {profile.email && (
            <a href={`mailto:${profile.email}`} className="card card-hover flex min-h-14 items-center gap-3 px-5 py-4">
              <Mail size={18} className="text-accent-ink" aria-hidden="true" />
              <span className="min-w-0 truncate text-sm">{profile.email}</span>
            </a>
          )}
          {activeSocials.map(([key, Icon, label]) => (
            <a key={key} href={profile.links[key]} target="_blank" rel="noreferrer" className="card card-hover flex min-h-14 items-center justify-between gap-3 px-5 py-4">
              <span className="flex items-center gap-3 text-sm"><Icon size={18} className="text-accent-ink" aria-hidden="true" />{label}</span>
              <ArrowUpRight size={15} className="text-faint" aria-hidden="true" />
            </a>
          ))}
        </div>

        <form data-reveal onSubmit={submit} className="card space-y-4 p-6 sm:p-8" noValidate={false}>
          {/* Honeypot: hidden from people, filled in by naive bots. */}
          <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="label block text-faint">Name
              <input required name="name" maxLength={100} autoComplete="name" className={field} placeholder="Your name" />
            </label>
            <label className="label block text-faint">Email
              <input required type="email" name="email" maxLength={150} autoComplete="email" className={field} placeholder="you@example.com" />
            </label>
          </div>
          <label className="label block text-faint">Subject
            <input required name="subject" maxLength={150} className={field} placeholder="What is this about?" />
          </label>
          <label className="label block text-faint">Message
            <textarea required minLength={5} maxLength={2000} name="message" rows={5} className={`${field} resize-y`} placeholder="What's on your mind?" />
          </label>
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button disabled={state === "sending"} className="btn btn-primary disabled:cursor-wait disabled:opacity-60">
              {state === "sending" ? "Sending…" : "Send message"} <Send size={15} aria-hidden="true" />
            </button>
            <p role="status" aria-live="polite" className="text-sm">
              {state === "sent" && <span className="flex items-center gap-2 text-accent-ink"><Check size={16} aria-hidden="true" /> Message sent. Thank you!</span>}
              {state === "fallback" && <span className="text-mist">Your email app should open with the message ready to send.</span>}
              {state === "error" && <span className="text-red-300">{msg}</span>}
            </p>
          </div>
        </form>
      </div>
    </Section>
  );
}
