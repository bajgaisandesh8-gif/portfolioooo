// Single source of truth. Empty links/URLs are hidden. Add real values here.
export const profile = {
  name: "Sandesh Bajgai", location: "Itahari, Nepal",
  email: "", links: { github: "", linkedin: "", instagram: "", x: "" } as Record<string, string>,
};
export const story = [
  { k: "Exploring security", t: "Cybersecurity is the direction I keep coming back to. I like understanding how systems fail so I can learn how to protect them." },
  { k: "How systems work", t: "I enjoy taking things apart, from networks to web apps, until I understand what is happening underneath." },
  { k: "Building projects", t: "I learn best by building: a hospitality platform, a phishing-awareness simulation, a networking lab." },
  { k: "Experimenting with AI", t: "I run local models with Ollama and try them in automation and development workflows." },
  { k: "Networking and Linux", t: "Kali Linux labs, networking and Linux are my practice ground for security fundamentals." },
  { k: "Ideas into products", t: "The goal is always the same: turn an idea into something that works." },
];
export const skills = [
  { group: "Cybersecurity", items: ["Ethical Hacking", "Kali Linux", "Networking", "Security Testing", "Phishing Awareness"] },
  { group: "Development", items: ["Python", "JavaScript", "HTML", "CSS", "SQL", "Git"] },
  { group: "Technologies", items: ["Linux", "VMware", "Next.js", "React", "Supabase", "Ollama", "AI Automation"] },
];
export type Project = { title: string; kind: string; desc: string; tech: string[]; accent: string; art: "hotel" | "phish" | "net" | "ai" | "audit"; details: string; contribution?: string; github?: string; live?: string };
export const projects: Project[] = [
  { title: "Sandesh Hospitality", kind: "Software", accent: "#f59e0b", art: "hotel", desc: "A hospitality management platform focused on structured operations and business workflows.", tech: ["Full-Stack", "SQL"], details: "Built around the day-to-day workflows of a hospitality business, with an emphasis on keeping operations structured." },
  { title: "InstaAware / SocialShield", kind: "Security", accent: "#ec4899", art: "phish", desc: "An educational phishing-awareness simulation with a social-media-inspired interface.", tech: ["Web", "Security Awareness"], details: "A safe, educational simulation that shows how phishing looks on a social-media-style interface so people can learn to recognise it." },
  { title: "NetLab", kind: "Security", accent: "#22d3ee", art: "net", desc: "A networking and cybersecurity learning environment.", tech: ["Networking", "Kali Linux", "VMware"], details: "A hands-on environment for practising networking and security concepts safely." },
  { title: "Radix Audit", kind: "Security", accent: "#8b5cf6", art: "audit", desc: "A security-testing and auditing project.", tech: ["Security Testing", "Auditing"], details: "A project exploring how to test and audit systems for security weaknesses." },
  { title: "Personal AI Experiments", kind: "AI", accent: "#3b82ff", art: "ai", desc: "Exploring local AI models, Ollama, automation and intelligent development workflows.", tech: ["Ollama", "Python", "AI Automation"], details: "Running models locally and testing how they can automate and speed up development work." },
];
export const achievements = [
  { when: "", title: "1st place, Skill Hunt", note: "Won first place at Skill Hunt." },
  { when: "2026", title: "3rd place, first hackathon", note: "Placed third at the first hackathon I entered." },
];
export const journey = [
  { title: "Computer Science at Kasturi College", note: "Studying Grade 12 Science with Computer Science." },
  { title: "Into cybersecurity", note: "Learning ethical hacking and penetration testing." },
  { title: "Kali Linux labs", note: "Building practical security labs to practise safely." },
  { title: "Skill Hunt, 1st place", note: "My first competition win." },
  { title: "First hackathon, 3rd place (2026)", note: "Built under time pressure and placed third." },
  { title: "Local AI and real projects", note: "Running models with Ollama and building real software." },
  { title: "Next: cybersecurity specialist", note: "Heading toward a career in security and software engineering." },
];
