"use client";
import { useId, useRef, useState } from "react";
import Image from "next/image";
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
    <Section id="topology" title="Explore my technical map" intro="A connected view of what I’m learning, building and exploring. Select a node to see how each area fits into the bigger picture.">
      <div className="topology-panel glass rounded-[1.75rem] p-5 sm:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 text-[10px] font-semibold tracking-[.18em] text-mist">
          <span className="inline-flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-cyan-200" /> LIVE LEARNING NETWORK</span>
          <span>CHOOSE A NODE TO EXPLORE</span>
        </div>
        <div className="topology-layout">
          <div className="topology-stage">
            <svg className="topology-lines" viewBox="0 0 800 560" preserveAspectRatio="none" aria-hidden="true">
              {nodePositions.map((point, index) => (
                <path key={capabilityNodes[index].id} d={edge(point)} className={index === activeIndex ? "topology-edge is-active" : "topology-edge"} />
              ))}
              {/* The pulse travels along whichever connection is selected. */}
              <circle key={active} className="topology-pulse" r="4">
                <animateMotion dur="2.4s" repeatCount="indefinite" path={edge(nodePositions[activeIndex])} />
              </circle>
            </svg>
            <div className="topology-center"><span>SB</span><strong>SANDESH</strong><small>LEARNING NODE</small></div>
            {capabilityNodes.map((node, index) => (
              <button key={node.id} type="button" onClick={() => select(node.id)} aria-pressed={active === node.id} aria-controls="topology-detail"
                className={`topology-node topology-node-${index} ${active === node.id ? "is-active" : ""}`}
                style={{ "--node-color": node.color } as React.CSSProperties}>
                <span className="topology-node-dot" />
                <strong>{node.label}</strong>
                <small>{node.sub}</small>
              </button>
            ))}
          </div>
          <div ref={detailRef} id="topology-detail" className="topology-detail" aria-live="polite">
            <motion.div key={selected.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
              <span className="text-[10px] font-bold tracking-[.18em]" style={{ color: selected.color }}>CONNECTED AREA / {String(activeIndex + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 font-display text-2xl font-bold">{selected.label}</h3>
              <p className="mt-1 text-xs tracking-wide text-mist/80">{selected.sub}</p>
              <p className="mt-4 text-sm leading-7 text-mist">{selected.detail}</p>
              <a href={selected.id === "projects" ? "#projects" : selected.id === "learning" ? "#journey" : "#skills"} className="mt-5 inline-flex min-h-11 items-center text-xs font-bold tracking-wider text-cyan transition-colors duration-200 hover:text-white">EXPLORE ↗</a>
            </motion.div>
          </div>
        </div>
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
  const [selectedTool, setSelectedTool] = useState<string | null>(null);
  const cur = skills[g];
  const tabsId = useId().replace(/:/g, "");
  const toolsByGroup: Record<string, { name: string; slug: string; color: string; detail: string }[]> = {
    Networking: [
      { name: "Wireshark", slug: "wireshark", color: "1679A7", detail: "Learning to inspect network traffic and understand protocols through packet analysis." },
      { name: "Cisco", slug: "cisco", color: "1BA0D7", detail: "Building networking fundamentals around devices, addressing, switching and routing concepts." },
      { name: "VMware", slug: "vmware", color: "607078", detail: "Using virtual machines and virtual networks to build isolated practice environments." },
      { name: "Linux", slug: "linux", color: "FCC624", detail: "Practising command-line workflows and understanding systems that support network services." },
    ],
    Cybersecurity: [
      { name: "Kali Linux", slug: "kalilinux", color: "557C94", detail: "Using Kali in controlled labs to learn security tools and responsible testing fundamentals." },
      { name: "Burp Suite", slug: "burpsuite", color: "FF6633", detail: "Learning how web requests and responses work during authorised web-security practice." },
      { name: "OWASP", slug: "owasp", color: "FFFFFF", detail: "Studying common web application security risks and defensive development practices." },
      { name: "Linux", slug: "linux", color: "FCC624", detail: "Strengthening Linux fundamentals for security work and lab environments." },
    ],
    Development: [
      { name: "Python", slug: "python", color: "3776AB", detail: "Building programming fundamentals and small backend, scripting and automation projects." },
      { name: "JavaScript", slug: "javascript", color: "F7DF1E", detail: "Learning interactive web development and application logic." },
      { name: "HTML5", slug: "html5", color: "E34F26", detail: "Structuring accessible pages and interfaces." },
      { name: "CSS3", slug: "css", color: "1572B6", detail: "Styling responsive layouts and building polished user interfaces." },
      { name: "React", slug: "react", color: "61DAFB", detail: "Building component-based interfaces with reusable UI and state." },
      { name: "Next.js", slug: "nextdotjs", color: "FFFFFF", detail: "Developing full-stack web applications with routing, server features and deployment." },
      { name: "Git", slug: "git", color: "F05032", detail: "Tracking code changes and managing project history." },
    ],
    "Tools & AI": [
      { name: "Ollama", slug: "ollama", color: "FFFFFF", detail: "Running language models locally and exploring private, offline AI workflows." },
      { name: "Docker", slug: "docker", color: "2496ED", detail: "Packaging services into containers for repeatable development environments." },
      { name: "Supabase", slug: "supabase", color: "3FCF8E", detail: "Working with PostgreSQL-backed data, authentication and application services." },
      { name: "Python", slug: "python", color: "3776AB", detail: "Using Python for experiments, scripts and AI-related workflows." },
    ],
  };
  const activeTools = toolsByGroup[cur.group] ?? [];
  const selected = activeTools.find((tool) => tool.name === selectedTool);

  return (
    <Section id="skills" title="Tools I’m learning with" intro="Choose an area, then select a logo to see what I’m learning with that tool.">
      <div className="grid items-center gap-8 lg:grid-cols-[220px_1fr]">
        <div className="flex flex-wrap gap-2 lg:flex-col" role="tablist" aria-label="Learning areas" aria-orientation="vertical">
          {skills.map((s, index) => (
            <button key={s.group} id={tabsId + "-tab-" + index} type="button" role="tab" aria-selected={g === index} aria-controls={tabsId + "-panel"} tabIndex={g === index ? 0 : -1}
              onClick={() => { setG(index); setSelectedTool(null); }}
              className={"rounded-full border px-4 py-3 text-left text-sm font-semibold transition " + (g === index ? "border-cyan-200/50 bg-cyan-200/10 text-cyan-100 shadow-[0_0_24px_-14px_rgba(103,232,249,.65)]" : "glass text-mist hover:border-white/25 hover:text-white")}>
              {s.group}
            </button>
          ))}
        </div>
        <div id={tabsId + "-panel"} role="tabpanel" aria-labelledby={tabsId + "-tab-" + g} tabIndex={0} className="min-w-0">
          <div className="grid items-center gap-6 md:grid-cols-[minmax(280px,390px)_1fr]">
            <div className="relative mx-auto aspect-square w-full max-w-[390px]">
              <div className="absolute inset-[12%] rounded-full border border-cyan-100/15 bg-cyan-100/[.025]" />
              <div className="absolute inset-[25%] rounded-full border border-dashed border-cyan-100/15" />
              <div className="absolute left-1/2 top-1/2 z-10 grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-cyan-100/25 bg-[#0b0b18] text-center shadow-[0_0_50px_-20px_rgba(103,232,249,.45)]">
                <span><strong className="block font-display text-lg text-cyan-100">SB</strong><small className="text-[9px] tracking-[.16em] text-mist">{cur.group.toUpperCase()}</small></span>
              </div>
              <div className={cur.group === "Cybersecurity" ? "tool-orbit-spin" : "contents"}>
                {activeTools.map((tool, index) => {
                  const angle = (index / activeTools.length) * Math.PI * 2 - Math.PI / 2;
                  const radius = cur.group === "Cybersecurity" ? 126 : 124;
                  const x = Math.cos(angle) * radius, y = Math.sin(angle) * radius;
                  const isSelected = selectedTool === tool.name;
                  return (
                    <motion.button key={tool.name} type="button" aria-label={"Show " + tool.name + " learning details"} aria-pressed={isSelected}
                      onClick={() => setSelectedTool((current) => current === tool.name ? null : tool.name)}
                      initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1, y: [0, -7, 0] }}
                      transition={{ opacity: { duration: 0.25 }, scale: { duration: 0.3 }, y: { duration: 3.2 + index * 0.25, repeat: Infinity, ease: "easeInOut", delay: index * 0.12 } }}
                      style={{ left: "calc(50% + " + x + "px - 34px)", top: "calc(50% + " + y + "px - 34px)" }}
                      className={"absolute z-20 grid h-[68px] w-[68px] place-items-center rounded-2xl border bg-[#0b0b18]/95 p-3 shadow-xl transition " + (isSelected ? "border-cyan-100/80 shadow-[0_0_28px_-8px_rgba(103,232,249,.65)]" : "border-white/10 hover:border-cyan-100/50")}>
                      <span className={cur.group === "Cybersecurity" ? "tool-orbit-counter" : "contents"}>
                        <img src={"https://cdn.simpleicons.org/" + tool.slug + "/" + tool.color} alt={tool.name + " logo"} className="h-9 w-9 object-contain" loading="lazy" />
                        <span className="mt-1 max-w-full truncate text-[8px] font-semibold text-white/75">{tool.name}</span>
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
            <motion.div key={selected ? selected.name : cur.group} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass min-h-52 rounded-2xl p-6 sm:p-7" aria-live="polite">
              <span className="text-[10px] font-bold tracking-[.18em] text-cyan-200/80">CURRENT LEARNING AREA</span>
              {selected ? <>
                <div className="mt-4 flex items-center gap-3"><img src={"https://cdn.simpleicons.org/" + selected.slug + "/" + selected.color} alt="" className="h-10 w-10 object-contain" /><h3 className="font-display text-2xl font-bold">{selected.name}</h3></div>
                <p className="mt-4 text-sm leading-7 text-mist">{selected.detail}</p>
              </> : <>
                <h3 className="mt-4 font-display text-2xl font-bold">{cur.group}</h3>
                <p className="mt-3 text-sm leading-7 text-mist">Select one of the floating logos to see how I’m currently using or learning that tool. These represent learning areas, not professional certifications.</p>
                <p className="mt-4 text-xs text-mist/65">{activeTools.length} tools in this area</p>
              </>}
            </motion.div>
          </div>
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
/** Real photos for the featured project: one large 16:9 frame plus thumbnails to switch between them. */
function PhotoPanel({ photos, accent }: { photos: NonNullable<Project["photos"]>; accent: string }) {
  const [shown, setShown] = useState(0);
  const photo = photos[shown];
  return (
    <figure className="relative border-b border-white/10 lg:border-b-0 lg:border-r">
      <div className="relative aspect-video overflow-hidden bg-black lg:aspect-auto lg:h-full lg:min-h-[340px]">
        <AnimatePresence initial={false}>
          <motion.div key={photo.src} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
            <Image src={photo.src} alt={photo.alt} fill sizes="(min-width:1024px) 600px, (min-width:640px) 90vw, 100vw" className="object-cover" />
          </motion.div>
        </AnimatePresence>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
        <figcaption className="absolute bottom-4 left-4 right-44 text-xs font-semibold text-white/90 sm:bottom-5 sm:left-5">
          <span className="block text-[10px] font-bold tracking-[.16em]" style={{ color: accent }}>SOS HACKATHON 2026</span>
          <span className="mt-1 block">{photo.caption}</span>
        </figcaption>
        {photos.length > 1 && (
          <div className="absolute bottom-3 right-3 flex gap-2 sm:bottom-4 sm:right-4">
            {photos.map((item, index) => (
              <button key={item.src} type="button" onClick={() => setShown(index)} aria-pressed={shown === index} aria-label={`Show photo ${index + 1}: ${item.caption}`}
                className={`relative h-11 w-[4.5rem] cursor-pointer overflow-hidden rounded-lg border-2 transition-[border-color,opacity] duration-200 ${shown === index ? "border-cyan-100" : "border-white/25 opacity-70 hover:opacity-100"}`}>
                <Image src={item.src} alt="" fill sizes="72px" className="object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>
    </figure>
  );
}

function ProjectCard({ p }: { p: Project }) {
  const featured = p.title === "RADIX AI";
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const move = (e: React.MouseEvent) => {
    const el = ref.current; if (!el) return; const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  };
  const photos = featured ? p.photos ?? [] : [];
  return (
    <motion.div {...reveal} className={`[perspective:900px] ${featured ? "sm:col-span-2 lg:col-span-6" : "lg:col-span-3"}`}>
      <div ref={ref} data-hover onMouseMove={photos.length ? undefined : move} onMouseLeave={() => ref.current && (ref.current.style.transform = "")} className={`glass h-full overflow-hidden rounded-3xl border transition-[border-color,box-shadow] duration-300 hover:border-cyan-100/25 hover:shadow-[0_18px_55px_-35px_rgba(103,232,249,.35)] ${featured ? "border-cyan-100/25 shadow-[0_18px_70px_-45px_rgba(103,232,249,.32)]" : "border-white/[.08]"} ${photos.length ? "lg:grid lg:grid-cols-[1.15fr_1fr]" : ""}`}>
        {photos.length ? <PhotoPanel photos={photos} accent={p.accent} /> : <div className={`${featured ? "h-52 sm:h-60" : "h-40 sm:h-48"} border-b border-white/10 p-4`} style={{ background: `radial-gradient(circle at 70% 20%, ${p.accent}33, transparent 70%)` }}><Art k={p.art} c={p.accent} /></div>}
        <div className={`p-5 sm:p-6 ${photos.length ? "lg:flex lg:flex-col lg:justify-center lg:p-8" : ""}`}>
          {featured && <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-100/25 bg-cyan-100/[.06] px-3 py-1.5 text-[10px] font-bold tracking-[.14em] text-cyan-100"><Trophy size={12}/> FIRST HACKATHON · 3RD PLACE</div>}
          <div className="flex items-center justify-between gap-2"><p className="text-xs" style={{ color: p.accent }}>{p.kind}</p><span className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] text-mist">{p.stage}</span></div>
          <h3 className="mt-2 font-display text-xl font-bold tracking-wide sm:text-2xl">{p.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-mist">{p.desc}</p>
          <ul className="mt-4 flex flex-wrap gap-2">{p.tech.map((t) => <li key={t} className="rounded-md bg-white/5 px-2.5 py-1 text-xs">{t}</li>)}</ul>
          <AnimatePresence initial={false}>{open && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden text-sm text-white/80">
            <p className="pt-4">{p.details}</p>{p.contribution && <p className="mt-2"><b>My contribution:</b> {p.contribution}</p>}</motion.div>}</AnimatePresence>
          <div className="mt-5 flex flex-wrap items-center gap-4 text-sm">
            <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="flex items-center gap-1 font-semibold" style={{ color: p.accent }}>{open ? "Hide details" : "Show details"}<ChevronDown size={16} className={`transition ${open ? "rotate-180" : ""}`} /></button>
            {p.github && <a className="flex items-center gap-1.5 hover:text-cyan" href={p.github} target="_blank" rel="noreferrer"><Github size={15} /> GitHub</a>}
            {p.live && <a className="flex items-center gap-1.5 hover:text-cyan" href={p.live} target="_blank" rel="noreferrer"><ExternalLink size={15} /> Open live project</a>}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
export function Projects() {
  return (
    <Section id="projects" title="Selected work" intro="A snapshot of projects at different stages. I label what is in development rather than presenting every idea as a finished product.">
      <div className="grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-6">{projects.map((p) => <ProjectCard key={p.title} p={p} />)}</div>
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
            <div className={`glass rounded-2xl p-5 ${a.photo ? "grid items-center gap-5 sm:grid-cols-[1fr_240px]" : ""}`}>
              <div>
                <h3 className="font-display text-xl font-bold">{a.title}{a.when && <span className="ml-3 text-sm font-normal text-mist">{a.when}</span>}</h3>
                <p className="mt-1 text-mist">{a.note}</p>
              </div>
              {a.photo && (
                <div className="relative aspect-video overflow-hidden rounded-xl border border-white/10">
                  <Image src={a.photo.src} alt={a.photo.alt} fill sizes="(min-width:640px) 240px, 90vw" className="object-cover" />
                </div>
              )}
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
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <Section id="journey" title="My journey" intro="A timeline of the steps, projects and milestones shaping my path so far.">
      <div ref={box} className="relative grid gap-7 md:grid-cols-[1fr_1.05fr]">
        <div className="relative rounded-2xl border border-white/[.06] bg-white/[.015] p-3 sm:p-4">
          <div className="absolute bottom-7 left-[27px] top-7 w-px bg-white/10" />
          <motion.div style={{ scaleY: progress, originY: 0 }} className="absolute bottom-7 left-[27px] top-7 w-px bg-gradient-to-b from-cyan-200 to-cyan-500" />
          <ol className="relative space-y-1">
            {journey.map((item, index) => (
              <li key={item.title}>
                <button type="button" onClick={() => setActive(index)} aria-pressed={active === index}
                  className={"group flex w-full items-center gap-4 rounded-xl px-2 py-3 text-left transition " + (active === index ? "bg-cyan-100/[.07]" : "hover:bg-white/[.035]")}>
                  <span className={"relative z-10 grid h-7 w-7 shrink-0 place-items-center rounded-full border text-[10px] font-bold transition " + (active === index ? "border-cyan-100 bg-cyan-100 text-[#101710] shadow-[0_0_18px_-4px_rgba(103,232,249,.8)]" : "border-white/20 bg-[#080811] text-mist group-hover:border-cyan-100/50")}>{String(index + 1).padStart(2, "0")}</span>
                  <span className={"min-w-0 text-sm " + (active === index ? "font-semibold text-white" : "text-mist group-hover:text-white")}>{item.title}</span>
                  <span className={"ml-auto text-xs " + (active === index ? "text-cyan-100" : "text-white/25")}>↗</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div className="md:sticky md:top-28 md:self-start">
          <AnimatePresence mode="wait">
            <motion.div key={active} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }} className="glass relative overflow-hidden rounded-2xl p-7 sm:p-9" aria-live="polite">
              <div className="absolute right-0 top-0 h-36 w-36 rounded-full bg-cyan-100/[.045] blur-3xl" />
              <div className="relative">
                <span className="text-[10px] font-bold tracking-[.2em] text-cyan-100/75">MILESTONE {String(active + 1).padStart(2, "0")} / {String(journey.length).padStart(2, "0")}</span>
                <h3 className="mt-4 font-display text-2xl font-bold leading-tight sm:text-3xl">{journey[active].title}</h3>
                <p className="mt-4 text-base leading-7 text-mist">{journey[active].note}</p>
                <div className="mt-8 h-px w-full bg-white/10" />
                <p className="mt-4 text-xs tracking-wide text-mist/65">SELECT ANOTHER MILESTONE TO EXPLORE THE TIMELINE</p>
              </div>
            </motion.div>
          </AnimatePresence>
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

const portfolioQuotes = [
  { number: "01", theme: "INFRASTRUCTURE", quote: "The internet feels invisible when it works. Understanding what keeps it connected is where the real work begins." },
  { number: "02", theme: "CYBERSECURITY", quote: "Security is not a tool you install at the end. It is a question you ask before every important decision." },
  { number: "03", theme: "ENGINEERING", quote: "Build with curiosity. Test with discipline. Document with honesty." },
  { number: "04", theme: "MINDSET", quote: "I would rather understand one system deeply than collect a hundred tools I cannot explain." },
];

export function Quotes() {
  return (
    <section id="field-words" className="mx-auto max-w-6xl px-5 py-20">
      <motion.div {...reveal} className="mb-10 max-w-2xl">
        <p className="mb-3 text-[10px] font-bold tracking-[.22em] text-cyan-300">FIELD NOTES / PRINCIPLES</p>
        <h2 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">Ideas I build by.</h2>
        <p className="mt-4 text-sm leading-7 text-mist">A few principles behind how I approach technology, learning and the systems people rely on.</p>
      </motion.div>
      <div className="grid gap-4 md:grid-cols-2">
        {portfolioQuotes.map((item, index) => (
          <motion.article key={item.number} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55, delay: index * 0.06 }} className={`glass group relative flex min-h-56 flex-col justify-between overflow-hidden rounded-2xl border border-white/[.08] p-6 transition hover:border-cyan-200/25 sm:p-8 ${index === 0 ? "md:col-span-2 md:min-h-64" : ""}`}>
            <span className="pointer-events-none absolute -right-2 -top-12 font-display text-[9rem] font-black leading-none text-white/[.025] transition group-hover:text-cyan-100/[.06]">{item.number}</span>
            <div className="relative flex items-center justify-between"><span className="text-[9px] font-bold tracking-[.2em] text-cyan-200/80">{item.theme}</span><span className="text-2xl text-cyan-100/50">“</span></div>
            <blockquote className={`relative mt-8 max-w-3xl font-display font-semibold leading-tight text-white ${index === 0 ? "text-2xl sm:text-4xl" : "text-xl sm:text-2xl"}`}>{item.quote}</blockquote>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
