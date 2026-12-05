import Image from "next/image";
import { ArrowRight, Github, Linkedin } from "lucide-react";
import { profile } from "@/lib/data";
import { delay } from "./ui";

// Server component: everything here is visible on first paint; entrance motion is pure CSS (.rise-in).
const facts = [
  { k: "1st place", v: "KITC Skill Hunt", href: "#project-skill-hunt", award: true },
  { k: "3rd place", v: "SOS Hackathon 2026", href: "#project-radix-ai", award: true },
  { k: "6 months", v: "IT Intern · Soaltee Westend, Itahari", href: "#experience", award: false },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative z-10 mx-auto grid max-w-page items-center gap-14 px-5 pb-20 pt-32 sm:px-8 lg:min-h-[92svh] lg:grid-cols-[1.25fr_.75fr] lg:gap-16 lg:pb-16 lg:pt-28"
    >
      <div className="min-w-0">
        <p className="rise-in font-mono text-[13px] text-faint" style={delay(0.05)}>
          <span className="text-accent-ink">sandesh@itahari</span>
          <span>:~$ </span>
          <span className="type-cmd text-ink" aria-hidden="true">whoami</span>
          <span className="sr-only">whoami</span>
          <span className="caret" aria-hidden="true" />
        </p>

        <h1
          className="rise-in mt-5 font-display text-[clamp(2.6rem,9.5vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.04em]"
          style={delay(0.15)}
        >
          Sandesh Bajgai
        </h1>

        <p className="rise-in mt-6 max-w-2xl font-display text-[clamp(1.2rem,2.4vw,1.6rem)] leading-snug text-ink/90" style={delay(0.25)}>
          {profile.headline}
        </p>
        <p className="rise-in mt-4 max-w-xl text-[15px] leading-7 text-mist" style={delay(0.32)}>
          {profile.bio}
        </p>

        <div className="rise-in mt-8 flex flex-wrap items-center gap-3" style={delay(0.4)}>
          <a href="#projects" className="btn btn-primary">
            View my work <ArrowRight size={16} aria-hidden="true" />
          </a>
          <a href="#contact" className="btn btn-ghost">Get in touch</a>
          <span className="flex items-center">
            <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"
              className="grid h-11 w-11 place-items-center rounded-lg text-mist transition-colors duration-200 hover:text-ink">
              <Github size={18} aria-hidden="true" />
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"
              className="grid h-11 w-11 place-items-center rounded-lg text-mist transition-colors duration-200 hover:text-ink">
              <Linkedin size={18} aria-hidden="true" />
            </a>
          </span>
        </div>

        <ul className="rise-in mt-12 grid max-w-2xl gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3" style={delay(0.5)}>
          {facts.map((fact) => (
            <li key={fact.v}>
              <a href={fact.href} className="flex h-full flex-col bg-bg px-4 py-3.5 transition-colors duration-200 hover:bg-surface">
                <span className={`label ${fact.award ? "text-award" : "text-accent-ink"}`}>{fact.k}</span>
                <span className="mt-1 text-sm text-ink">{fact.v}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="rise-in mx-auto w-full max-w-[360px] sm:max-w-[400px] lg:max-w-none" style={delay(0.3)}>
        <div className="portrait-frame">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-surface">
            <Image
              src="/sandesh.jpg"
              alt="Portrait of Sandesh Bajgai"
              fill
              priority
              sizes="(min-width:1024px) 420px, (min-width:640px) 400px, 90vw"
              className="object-cover object-[50%_22%]"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg/70 to-transparent" />
          </div>
        </div>
        <div className="label mt-4 flex items-center justify-between gap-3 text-faint">
          <span className="flex items-center gap-2">
            <span className="pulse-dot chip-dot text-accent" aria-hidden="true" /> {profile.location}
          </span>
          <span>CS · {profile.college}</span>
        </div>
      </div>
    </section>
  );
}
