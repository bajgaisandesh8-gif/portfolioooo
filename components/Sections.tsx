"use client";
import { useId, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Github, Linkedin, Instagram, Twitter, ExternalLink, ChevronDown, Trophy, Send, Mail, Check } from "lucide-react";
import { story, skills, projects, achievements, journey, capabilityNodes, profile, type Project } from "@/lib/data";
import Magnetic from "./Magnetic";

const reveal = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-60px" }, transition: { duration: 0.6 } };

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-5 py-24">
      <motion.div {...reveal} className="mb-12 max-w-2xl">
        <h2 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h2>
        {intro && <p className="mt-4 text-mist">{intro}</p>}
      </motion.div>
      {children}
    </section>
  );
}

export function Topology() {
  const [active, setActive] = useState("networking");
  const selected = capabilityNodes.find((node) => node.id === active) ?? capabilityNodes[0];
  const nodePositions = [
    { x: 400, y: 52 }, { x: 654, y: 165 }, { x: 654, y: 395 },
    { x: 400, y: 508 }, { x: 146, y: 395 }, { x: 146, y: 165 },
  ];
  return (
    <Section id="topology" title="Explore my technical map" intro="A connected view of what I’m learning, building and exploring. Select a node to see how each area fits into the bigger picture.">
      <div className="topology-panel glass rounded-[1.75rem] p-5 sm:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 text-[10px] font-semibold tracking-[.18em] text-mist">
          <span className="inline-flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-emerald-200" /> LIVE LEARNING NETWORK</span>
          <span>CHOOSE A NODE TO EXPLORE</span>
        </div>
        <div className="topology-stage">
          <svg className="topology-lines" viewBox="0 0 800 560" preserveAspectRatio="none" aria-hidden="true">
            {nodePositions.map((point, index) => {
              const cx = 400, cy = 280;
              const mx = (cx + point.x) / 2 + (point.x - cx) * 0.08;
              const my = (cy + point.y) / 2 + (point.y - cy) * 0.08;
              return <path key={capabilityNodes[index].id} d={`M ${cx} ${cy} Q ${mx} ${my} ${point.x} ${point.y}`} className={active === capabilityNodes[index].id ? "topology-edge is-active" : "topology-edge"} />;
            })}
            <circle className="topology-pulse" r="4">
              <animateMotion dur="3.8s" repeatCount="indefinite" path="M 400 280 Q 410 160 400 52" />
            </circle>
          </svg>
          <div className="topology-center"><span>SB</span><strong>SANDESH</strong><small>LEARNING NODE</small></div>
          {capabilityNodes.map((node, index) => (
            <button key={node.id} type="button" onClick={() => setActive(node.id)} aria-pressed={active === node.id}
              className={`topology-node topology-node-${index} ${active === node.id ? "is-active" : ""}`}
              style={{ "--node-color": node.color } as React.CSSProperties}>
              <span className="topology-node-dot" />
              <strong>{node.label}</strong>
              <small>{node.sub}</small>
            </button>
          ))}
        </div>
        <motion.div key={selected.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="topology-detail" aria-live="polite">
          <div>
            <span className="text-[10px] font-bold tracking-[.18em]" style={{ color: selected.color }}>CONNECTED AREA / {String(capabilityNodes.findIndex((n) => n.id === selected.id) + 1).padStart(2, "0")}</span>
            <h3 className="mt-2 font-display text-2xl font-bold">{selected.label}</h3>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-mist">{selected.detail}</p>
          </div>
          <a href={selected.id === "projects" ? "#projects" : selected.id === "learning" ? "#journey" : "#skills"} className="shrink-0 text-xs font-bold tracking-wider text-cyan hover:text-white">EXPLORE ↗</a>
        </motion.div>
        <p className="mt-5 text-xs leading-6 text-mist/70">A personal learning map, not a proficiency score or a claim of professional certification.</p>
      </div>
    </Section>
  );
}

export function About() {
  const [i, setI] = useState(0);
  const tabsId = useId().replace(/:/g, "");

  function handleTabKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, current: number) {
    let next = current;
    if (event.key === "ArrowDown") next = (current + 1) % story.length;
    else if (event.key === "ArrowUp") next = (current - 1 + story.length) % story.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = story.length - 1;
    else return;

    event.preventDefault();
    setI(next);
    document.getElementById(`${tabsId}-tab-${next}`)?.focus();
  }

  return (
    <Section id="about" title="Curiosity, with a direction" intro="I’m a Computer Science student in Itahari, Nepal. My current direction is cybersecurity, supported by networking fundamentals and the habit of building software to understand how systems work.">
      <div className="grid gap-6 md:grid-cols-[1fr_1.2fr]">
        <ul className="space-y-2" role="tablist" aria-label="Interests" aria-orientation="vertical">
          {story.map((s, n) => (
            <li key={s.k}>
              <button
                id={`${tabsId}-tab-${n}`}
                type="button"
                role="tab"
                aria-selected={i === n}
                aria-controls={`${tabsId}-panel`}
                tabIndex={i === n ? 0 : -1}
                onClick={() => setI(n)}
                onKeyDown={(event) => handleTabKeyDown(event, n)}
                className={`relative w-full rounded-xl px-5 py-3.5 text-left font-display text-lg transition ${i === n ? "text-white" : "text-mist hover:text-white"}`}
              >
                {i === n && <motion.span layoutId="story" className="absolute inset-0 -z-10 rounded-xl border border-white/10 bg-white/[.06]" />}
                {s.k}
              </button>
            </li>
          ))}
        </ul>
        <div
          id={`${tabsId}-panel`}
          role="tabpanel"
          aria-labelledby={`${tabsId}-tab-${i}`}
          tabIndex={0}
          className="glass relative min-h-56 overflow-hidden rounded-2xl p-8 md:p-10"
        >
          <motion.p key={i} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="max-w-prose font-display text-2xl leading-snug sm:text-3xl" aria-live="polite">{story[i].t}</motion.p>
          <p className="absolute bottom-5 right-6 text-sm text-mist">{profile.location}</p>
        </div>
      </div>
    </Section>
  );
}

export function Skills() {
  const [g, setG] = useState(0);
  const cur = skills[g], n = cur.items.length;
  const [hot, setHot] = useState<string | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const tabsId = useId().replace(/:/g, "");

  function handleTabKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, current: number) {
    let next = current;
    if (event.key === "ArrowRight") next = (current + 1) % skills.length;
    else if (event.key === "ArrowLeft") next = (current - 1 + skills.length) % skills.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = skills.length - 1;
    else return;

    event.preventDefault();
    setG(next);
    setHot(null);
    setSelectedSkill(null);
    document.getElementById(`${tabsId}-tab-${next}`)?.focus();
  }

  return (
    <Section id="skills" title="Tools I’m learning with" intro="These are current study and project areas, not proficiency ratings. I care more about being clear on what I can demonstrate than attaching arbitrary percentages to skills.">
      <div className="grid items-center gap-8 md:grid-cols-[auto_1fr]">
        <div className="flex flex-col gap-2" role="tablist" aria-label="Skill categories" aria-orientation="vertical">
          {skills.map((s, k) => (
            <button
              key={s.group}
              id={`${tabsId}-tab-${k}`}
              type="button"
              role="tab"
              aria-selected={g === k}
              aria-controls={`${tabsId}-panel`}
              tabIndex={g === k ? 0 : -1}
              onClick={() => { setG(k); setHot(null); setSelectedSkill(null); }}
              onKeyDown={(event) => handleTabKeyDown(event, k)}
              className={`rounded-full px-5 py-2.5 text-left font-display ${g === k ? "bg-gradient-to-r from-volt to-violet" : "glass text-mist hover:text-white"}`}
            >
              {s.group}
            </button>
          ))}
        </div>
        <div
          id={`${tabsId}-panel`}
          role="tabpanel"
          aria-labelledby={`${tabsId}-tab-${g}`}
          tabIndex={0}
          className="min-w-0"
        >
          <div className="glass mx-auto aspect-square w-full max-w-[460px] rounded-full p-2">
            <svg viewBox="-200 -200 400 400" className="h-full w-full" aria-hidden="true" focusable="false">
              <circle r="140" fill="none" stroke="rgba(255,255,255,.1)" strokeDasharray="2 6" />
              <g className="[transform-origin:center] motion-safe:animate-[spin_60s_linear_infinite]" key={g}>
                {cur.items.map((it, k) => {
                  const a = (k / n) * Math.PI * 2 - Math.PI / 2, x = Math.cos(a) * 140, y = Math.sin(a) * 140;
                  const highlighted = hot === it || selectedSkill === it;
                  return (
                    <g key={it}>
                      <line x1="0" y1="0" x2={x} y2={y} stroke={highlighted ? "#22d3ee" : "rgba(59,130,255,.25)"} />
                      <circle cx={x} cy={y} r={highlighted ? 9 : 6} fill={highlighted ? "#22d3ee" : "#8b5cf6"} className="transition-all" />
                    </g>
                  );
                })}
              </g>
              <text textAnchor="middle" y="-4" fill="#fff" fontSize="22" fontFamily="Syne Variable">{cur.group}</text>
              <text textAnchor="middle" y="22" fill="#22d3ee" fontSize="15">{hot ?? selectedSkill ?? `${n} skills`}</text>
            </svg>
          </div>
          <ul className="mt-8 flex flex-wrap gap-2" aria-label={`${cur.group} skills`}>
            {cur.items.map((skill) => (
              <li key={skill}>
                <button
                  type="button"
                  aria-pressed={selectedSkill === skill}
                  onClick={() => setSelectedSkill((current) => current === skill ? null : skill)}
                  onMouseEnter={() => setHot(skill)}
                  onMouseLeave={() => setHot(null)}
                  onFocus={() => setHot(skill)}
                  onBlur={() => setHot(null)}
                  className={`skill-key rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${hot === skill || selectedSkill === skill ? "is-selected border-cyan text-cyan" : "border-white/10 text-white/80"}`}
                >
                  {skill}
                </button>
              </li>
            ))}
          </ul>
          <p className="sr-only" aria-live="polite">{selectedSkill ? `${selectedSkill} selected` : `${cur.group}: ${n} learning areas`}</p>
        </div>
      </div>
    </Section>
  );
}

function Art({ k, c }: { k: Project["art"]; c: string }) {
  const s = { stroke: c, fill: "none", strokeWidth: 1.5 } as const;
  return (<svg viewBox="0 0 200 90" className="h-full w-full" aria-hidden>
    {k === "hotel" && <>{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={20 + i * 34} y={70 - (i % 3) * 18 - 14} width="24" height={(i % 3) * 18 + 14} {...s} />)}<path d="M10 80H190" {...s} /></>}
    {k === "phish" && <><rect x="55" y="12" width="90" height="62" rx="8" {...s} /><circle cx="75" cy="30" r="7" {...s} /><path d="M66 50h68M66 60h44" {...s} /><path d="M150 20c20 8 20 38 0 46" {...s} strokeDasharray="3 4" /></>}
    {k === "net" && <>{[[30, 60], [80, 20], [120, 62], [170, 28], [100, 45]].map(([x, y], i, a) => <g key={i}><circle cx={x} cy={y} r="6" {...s} />{i > 0 && <path d={`M${a[i - 1][0]} ${a[i - 1][1]}L${x} ${y}`} {...s} opacity=".5" />}</g>)}</>}
    {k === "ai" && <>{[0, 1, 2].flatMap((l) => [0, 1, 2, 3].map((n) => <circle key={`${l}${n}`} cx={40 + l * 60} cy={15 + n * 20} r="5" {...s} />))}<path d="M45 35L95 55M45 55L95 15M105 15L155 75M105 75L155 35" {...s} opacity=".4" /></>}
    {k === "audit" && <><path d="M100 8l40 14v26c0 18-16 30-40 38-24-8-40-20-40-38V22z" {...s} /><path d="M82 46l14 14 26-28" {...s} /></>}
  </svg>);
}
function ProjectCard({ p, index }: { p: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const move = (e: React.MouseEvent) => {
    const el = ref.current; if (!el) return; const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  };
  return (
    <motion.div {...reveal} className={`[perspective:900px] ${index < 2 ? "lg:col-span-3" : "lg:col-span-2"}`}>
      <div ref={ref} data-hover onMouseMove={move} onMouseLeave={() => ref.current && (ref.current.style.transform = "")} className="glass h-full overflow-hidden rounded-2xl transition-transform duration-200 ease-out">
        <div className={`${index < 2 ? "h-40 sm:h-48" : "h-32"} border-b border-white/10 p-4`} style={{ background: `radial-gradient(circle at 70% 20%, ${p.accent}33, transparent 70%)` }}><Art k={p.art} c={p.accent} /></div>
        <div className="p-6">
          <div className="flex items-center justify-between gap-2"><p className="text-xs" style={{ color: p.accent }}>{p.kind}</p><span className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] text-mist">{p.stage}</span></div>
          <h3 className="mt-1 font-display text-2xl font-bold">{p.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-mist">{p.desc}</p>
          <ul className="mt-4 flex flex-wrap gap-2">{p.tech.map((t) => <li key={t} className="rounded-md bg-white/5 px-2.5 py-1 text-xs">{t}</li>)}</ul>
          <AnimatePresence initial={false}>{open && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden text-sm text-white/80">
            <p className="pt-4">{p.details}</p>{p.contribution && <p className="mt-2"><b>My contribution:</b> {p.contribution}</p>}</motion.div>}</AnimatePresence>
          <div className="mt-5 flex flex-wrap items-center gap-4 text-sm">
            <button onClick={() => setOpen(!open)} aria-expanded={open} className="flex items-center gap-1 font-semibold" style={{ color: p.accent }}>{open ? "Hide details" : "Show details"}<ChevronDown size={16} className={`transition ${open ? "rotate-180" : ""}`} /></button>
            {p.github && <a className="flex items-center gap-1.5 hover:text-cyan" href={p.github} target="_blank" rel="noreferrer"><Github size={15} /> GitHub</a>}
            {p.live && <a className="flex items-center gap-1.5 hover:text-cyan" href={p.live} target="_blank" rel="noreferrer"><ExternalLink size={15} /> Live demo</a>}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
export function Projects() {
  return (
    <Section id="projects" title="Selected work" intro="A snapshot of projects at different stages. I label what is in development rather than presenting every idea as a finished product.">
      <div className="grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-6">{projects.map((p, index) => <ProjectCard key={p.title} p={p} index={index} />)}</div>
    </Section>
  );
}

export function Achievements() {
  return (
    <Section id="achievements" title="Achievements">
      <ol className="relative ml-3 space-y-8 border-l border-cyan/30 pl-8">
        {achievements.map((a) => (
          <motion.li key={a.title} {...reveal} className="relative">
            <span className="absolute -left-[3.15rem] grid h-9 w-9 place-items-center rounded-full border border-cyan/50 bg-black text-cyan shadow-[0_0_20px_-2px_#22d3ee]"><Trophy size={16} /></span>
            <div className="glass rounded-2xl p-5">
              <h3 className="font-display text-xl font-bold">{a.title}{a.when && <span className="ml-3 text-sm font-normal text-mist">{a.when}</span>}</h3>
              <p className="mt-1 text-mist">{a.note}</p>
            </div>
          </motion.li>))}
      </ol>
    </Section>
  );
}

export function Journey() {
  const [active, setActive] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: box, offset: ["start 70%", "end 60%"] });
  const h = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });
  return (
    <Section id="journey" title="My journey" intro="Select a step to read more.">
      <div ref={box} className="relative grid gap-8 md:grid-cols-[1fr_1fr]">
        <div className="relative">
          <div className="absolute bottom-2 left-[11px] top-2 w-px bg-white/10" />
          <motion.div style={{ scaleY: h, originY: 0 }} className="absolute bottom-2 left-[11px] top-2 w-px bg-gradient-to-b from-cyan to-violet" />
          <ul className="space-y-2">
            {journey.map((j, i) => (
              <li key={j.title}><button onClick={() => setActive(i)} aria-pressed={active === i} className={`flex w-full items-center gap-5 rounded-xl p-2 text-left transition ${active === i ? "bg-white/5" : "hover:bg-white/[.03]"}`}>
                <span className={`relative z-10 h-6 w-6 shrink-0 rounded-full border-2 transition ${active === i ? "border-cyan bg-cyan shadow-[0_0_16px_#22d3ee]" : "border-violet/60 bg-black"}`} />
                <span className={active === i ? "font-semibold text-white" : "text-mist"}>{j.title}</span>
              </button></li>))}
          </ul>
        </div>
        <div className="md:sticky md:top-28 md:self-start">
          <motion.div key={active} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} className="glass rounded-2xl p-8" aria-live="polite">
            <h3 className="font-display text-2xl font-bold grad">{journey[active].title}</h3>
            <p className="mt-3 text-lg text-white/85">{journey[active].note}</p>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}

const socials = [["github", Github, "GitHub"], ["linkedin", Linkedin, "LinkedIn"], ["instagram", Instagram, "Instagram"], ["x", Twitter, "X"]] as const;

export function Contact() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error" | "fallback">("idle");
  const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setState("sending");
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) });
      if (r.ok) { setState("sent"); (e.target as HTMLFormElement).reset(); return; }
      const j = await r.json().catch(() => ({}));
      if (r.status === 503 && profile.email) {
        window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(d.subject || "Portfolio message from " + d.name)}&body=${encodeURIComponent(d.message + "\n\n" + d.name + " <" + d.email + ">")}`;
        setState("fallback"); return;
      }
      setMsg(r.status === 503 ? "Messaging isn't set up yet. Please try again later." : j.error || "Something went wrong."); setState("error");
    } catch { setMsg("Network error. Check your connection and try again."); setState("error"); }
  }
  const field = "w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 outline-none transition placeholder:text-white/30 focus:border-cyan/70";
  const active = socials.filter(([k]) => profile.links[k]);
  return (
    <Section id="contact" title="Have an idea? Let's build something meaningful." intro="For project conversations, thoughtful collaborations or questions about what I’m building and learning.">
      <div className="grid gap-8 md:grid-cols-[1.2fr_1fr]">
        <motion.form {...reveal} onSubmit={submit} className="glass space-y-4 rounded-2xl p-6">
          <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
          <label className="block text-sm">Name<input required name="name" maxLength={100} autoComplete="name" className={`${field} mt-1.5`} placeholder="Your name" /></label>
          <label className="block text-sm">Email<input required type="email" name="email" autoComplete="email" className={`${field} mt-1.5`} placeholder="you@example.com" /></label>
          <label className="block text-sm">Subject<input required name="subject" maxLength={150} className={`${field} mt-1.5`} placeholder="What is this about?" /></label>
          <label className="block text-sm">Message<textarea required minLength={5} maxLength={2000} name="message" rows={5} className={`${field} mt-1.5 resize-y`} placeholder="What's on your mind?" /></label>
          <Magnetic><button disabled={state === "sending"} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-volt to-violet px-6 py-3 font-semibold transition hover:scale-[1.03] disabled:opacity-60">
            {state === "sending" ? "Sending…" : "Send message"} <Send size={16} /></button></Magnetic>
          <p role="status" className="min-h-5 text-sm">
            {state === "sent" && <span className="flex items-center gap-2 text-cyan"><Check size={16} /> Message saved. Thank you!</span>}
            {state === "fallback" && <span className="text-cyan">Your email app should open with the message ready to send.</span>}
            {state === "error" && <span className="text-red-400">{msg}</span>}
          </p>
        </motion.form>
        <motion.div {...reveal} className="space-y-4">
          {profile.email && <a href={`mailto:${profile.email}`} className="glass flex items-center gap-3 rounded-2xl p-4 hover:border-cyan/50"><Mail className="text-cyan" /> {profile.email}</a>}
          {active.map(([k, Icon, label]) => <a key={k} href={profile.links[k]} target="_blank" rel="noreferrer" className="glass flex items-center gap-3 rounded-2xl p-4 hover:border-cyan/50"><Icon className="text-cyan" /> {label}</a>)}
          {!profile.email && active.length === 0 && <p className="glass rounded-2xl p-5 text-sm text-mist">Direct links will appear here once they're added in <code>lib/data.ts</code>.</p>}
        </motion.div>
      </div>
    </Section>
  );
}

export function Footer() {
  return <footer className="border-t border-white/10 py-8 text-center text-sm text-mist">© {new Date().getFullYear()} Sandesh Bajgai · Itahari, Nepal</footer>;
}
